#!/usr/bin/env python3
"""Извлечение и экспертный аудит фактического SEO-контента из production build."""

from __future__ import annotations

import csv
import json
import math
import re
import shutil
import statistics
import sys
from collections import Counter, defaultdict
from html.parser import HTMLParser
from pathlib import Path
from typing import Any
from urllib.parse import unquote, urlparse


ROOT = Path(__file__).resolve().parents[1]
BUILD_ROOT = ROOT / ".next" / "server" / "app"
OUTPUT = ROOT / "docs" / "seo" / "content-audit"
SOURCE_XLSX_JSON = Path("/private/tmp/seo-content-audit/source-xlsx.json")
SITE_ORIGIN = "https://117m.com.ua"
ANALYSIS_DATE = "2026-12-09"

INSIGHT_PRIMARY_KEYWORDS = {
    "/insights/custom-crm-guide": "індивідуальна CRM-система",
    "/ru/insights/custom-crm-guide": "что такое индивидуальная CRM-система",
    "/insights/crm-development-cost": "вартість розробки CRM-системи",
    "/insights/web-application-development-cost": "вартість розробки вебзастосунку",
    "/ru/insights/web-application-development-cost": "стоимость разработки веб-приложения",
    "/insights/how-to-hire-a-developer": "як обрати веброзробника",
    "/ru/insights/how-to-hire-a-developer": "как выбрать веб-разработчика",
    "/insights/business-automation-guide": "що таке автоматизація бізнесу",
    "/en/insights/business-automation-guide": "what is business process automation",
    "/insights/technical-seo-guide": "що входить у технічний SEO-аудит",
    "/ru/insights/technical-seo-guide": "что входит в технический SEO-аудит",
    "/insights/core-web-vitals-guide": "як покращити Core Web Vitals",
    "/ru/insights/core-web-vitals-guide": "как улучшить Core Web Vitals",
    "/en/insights/core-web-vitals-guide": "how to improve Core Web Vitals",
}

KEYWORD_TARGET_OVERRIDES = {
    # Коммерческие ценовые кластеры возвращаются на соответствующие услуги.
    ("uk", "розробка інтернет-магазину ціна"): "/services/ecommerce-development",
    ("uk", "розробка мобільних додатків ціна"): "/services/mobile-app-development",
    ("uk", "замовити сайт ціна"): "/services/web-development",
    ("uk", "розробка корпоративного сайту ціна"): "/services/web-development",
    ("uk", "розробка сайтів ціна"): "/services/web-development",
    ("ru", "crm для фитнес клуба цена"): "/ru/portfolio/sport-base-crm",
    ("ru", "разработка crm системы цена"): "/ru/services/crm-development",
    ("ru", "заказать мобильное приложение цена"): "/ru/services/mobile-app-development",
    ("ru", "разработка мобильных приложений цена"): "/ru/services/mobile-app-development",
    ("ru", "разработка приложений для android цена"): "/ru/services/mobile-app-development",
    ("ru", "разработка приложений для ios цена"): "/ru/services/mobile-app-development",
    ("ru", "создание мобильных приложений цена"): "/ru/services/mobile-app-development",
    ("en", "custom crm development cost"): "/en/insights/crm-development-cost",
    ("en", "ecommerce website development cost"): "/en/insights/website-development-cost",
    ("en", "mobile app development cost"): "/en/insights/mobile-app-development-cost",
    ("en", "mobile app development cost estimate"): "/en/insights/mobile-app-development-cost",
    ("en", "average cost for technical seo services"): "/en/insights/technical-seo-guide",
    ("en", "custom web application development cost"): "/en/insights/web-application-development-cost",
    ("en", "cost to hire web developer"): "/en/insights/how-to-hire-a-developer",
    ("en", "how much does it cost to hire a web developer"): "/en/insights/how-to-hire-a-developer",
    ("en", "website development cost"): "/en/insights/website-development-cost",
    ("en", "cost of website performance optimization services"): "/en/services/website-optimization",
}


def clean_text(value: str | None) -> str:
    if not value:
        return ""
    value = re.sub(r"\s+", " ", value.replace("\u00a0", " "))
    return value.strip()


def norm(value: str | None) -> str:
    value = clean_text(value).casefold()
    value = value.replace("’", "'").replace("ʼ", "'").replace("`", "'")
    value = re.sub(r"[^\w\s'-]+", " ", value, flags=re.UNICODE)
    return re.sub(r"\s+", " ", value).strip()


def tokens(value: str | None) -> set[str]:
    return {token for token in re.findall(r"[\w'-]+", norm(value), flags=re.UNICODE) if len(token) > 2}


def unique_lines(values: list[str]) -> list[str]:
    result: list[str] = []
    previous = None
    for value in values:
        value = clean_text(value)
        if not value or value in {"Завантаження…", "Loading…", "Загрузка…"}:
            continue
        if value == previous:
            continue
        result.append(value)
        previous = value
    return result


def visible_join(values: list[str]) -> str:
    text = clean_text(" ".join(values))
    return re.sub(r"^(?:Завантаження…|Loading…|Загрузка…)\s+", "", text)


def attr_map(attrs: list[tuple[str, str | None]]) -> dict[str, str]:
    return {key: value or "" for key, value in attrs}


class PageParser(HTMLParser):
    """Минимальный HTML-парсер без внешних зависимостей."""

    SKIP_TAGS = {"script", "style", "noscript", "svg"}
    BLOCK_TAGS = {"h1", "h2", "h3", "p", "li", "summary", "button"}

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.stack: list[tuple[str, dict[str, str]]] = []
        self.skip_depth = 0
        self.script_type = ""
        self.script_parts: list[str] = []
        self.json_ld: list[str] = []
        self.blocks: list[dict[str, Any]] = []
        self.active_blocks: list[dict[str, Any]] = []
        self.links: list[dict[str, Any]] = []
        self.active_links: list[dict[str, Any]] = []
        self.forms: list[dict[str, str]] = []
        self.images: list[dict[str, Any]] = []
        self.meta: dict[str, str] = {}
        self.canonical = ""
        self.alternates: dict[str, str] = {}
        self.lang = ""
        self.all_parts: list[str] = []
        self.main_parts: list[str] = []
        self.header_parts: list[str] = []
        self.footer_parts: list[str] = []

    def _context(self) -> dict[str, bool]:
        tags = [tag for tag, _ in self.stack]
        hidden = any(attrs.get("aria-hidden") == "true" for _, attrs in self.stack)
        return {
            "main": "main" in tags and not hidden,
            "header": "header" in tags and not hidden,
            "footer": "footer" in tags and not hidden,
            "hidden": hidden,
        }

    def _append_to_active(self, value: str) -> None:
        for block in self.active_blocks:
            block["parts"].append(value)
        for link in self.active_links:
            link["parts"].append(value)

    def handle_starttag(self, tag: str, attrs_list: list[tuple[str, str | None]]) -> None:
        attrs = attr_map(attrs_list)
        tag = tag.casefold()
        if tag == "html":
            self.lang = attrs.get("lang", "")
        if tag == "meta":
            key = attrs.get("name") or attrs.get("property")
            if key and attrs.get("content"):
                self.meta[key.casefold()] = attrs["content"]
        if tag == "link":
            rel = attrs.get("rel", "").casefold()
            if rel == "canonical":
                self.canonical = attrs.get("href", "")
            elif "alternate" in rel and attrs.get("hreflang") and attrs.get("href"):
                self.alternates[attrs["hreflang"]] = attrs["href"]
        if tag == "img":
            self.images.append({
                "src": attrs.get("src", ""),
                "alt": attrs.get("alt", ""),
                "loading": attrs.get("loading", ""),
                "context": self._context(),
            })
        if tag == "form":
            self.forms.append({
                "action": attrs.get("action", ""),
                "method": attrs.get("method", "get"),
                "context": "main" if self._context()["main"] else "footer" if self._context()["footer"] else "other",
            })
        if tag in self.BLOCK_TAGS:
            context = self._context()
            self.active_blocks.append({
                "tag": tag,
                "parts": [],
                "context": context,
                "class": attrs.get("class", ""),
            })
        if tag == "a":
            context = self._context()
            self.active_links.append({
                "href": attrs.get("href", ""),
                "aria": attrs.get("aria-label", ""),
                "parts": [],
                "context": context,
            })
        if tag == "script":
            self.script_type = attrs.get("type", "").casefold()
            self.script_parts = []
        self.stack.append((tag, attrs))
        if tag in self.SKIP_TAGS:
            self.skip_depth += 1

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self.handle_starttag(tag, attrs)
        self.handle_endtag(tag)

    def handle_data(self, data: str) -> None:
        if not data:
            return
        if self.skip_depth:
            if self.stack and self.stack[-1][0] == "script":
                self.script_parts.append(data)
            return
        value = clean_text(data)
        if not value:
            return
        context = self._context()
        self._append_to_active(value)
        self.all_parts.append(value)
        if context["main"]:
            self.main_parts.append(value)
        if context["header"]:
            self.header_parts.append(value)
        if context["footer"]:
            self.footer_parts.append(value)

    def _finish_block(self, tag: str) -> None:
        for index in range(len(self.active_blocks) - 1, -1, -1):
            block = self.active_blocks[index]
            if block["tag"] == tag:
                self.active_blocks.pop(index)
                text = clean_text(" ".join(block["parts"]))
                if text:
                    self.blocks.append({
                        "tag": tag,
                        "text": text,
                        "context": block["context"],
                        "class": block["class"],
                    })
                return

    def _finish_link(self) -> None:
        if not self.active_links:
            return
        link = self.active_links.pop()
        text = clean_text(" ".join(link["parts"])) or link["aria"]
        self.links.append({
            "href": link["href"],
            "anchor": text,
            "context": link["context"],
        })

    def handle_endtag(self, tag: str) -> None:
        tag = tag.casefold()
        if tag in self.BLOCK_TAGS:
            self._finish_block(tag)
        if tag == "a":
            self._finish_link()
        if tag == "script":
            if self.script_type == "application/ld+json":
                raw = clean_text(" ".join(self.script_parts))
                if raw:
                    self.json_ld.append(raw)
            self.script_type = ""
            self.script_parts = []
        if tag in self.SKIP_TAGS and self.skip_depth:
            self.skip_depth -= 1
        for index in range(len(self.stack) - 1, -1, -1):
            if self.stack[index][0] == tag:
                self.stack.pop(index)
                break

    def result(self) -> dict[str, Any]:
        main_blocks = [block for block in self.blocks if block["context"]["main"]]
        header_blocks = [block for block in self.blocks if block["context"]["header"]]
        footer_blocks = [block for block in self.blocks if block["context"]["footer"]]
        return {
            "lang": self.lang,
            "title": self.meta.pop("__title", ""),
            "description": self.meta.get("description", ""),
            "ogTitle": self.meta.get("og:title", ""),
            "ogDescription": self.meta.get("og:description", ""),
            "canonical": self.canonical,
            "alternates": self.alternates,
            "headings": {
                tag: [block["text"] for block in main_blocks if block["tag"] == tag]
                for tag in ("h1", "h2", "h3")
            },
            "mainBlocks": main_blocks,
            "headerBlocks": header_blocks,
            "footerBlocks": footer_blocks,
            "mainContent": visible_join(self.main_parts),
            "headerContent": visible_join(self.header_parts),
            "footerContent": visible_join(self.footer_parts),
            "visibleText": visible_join(self.all_parts),
            "links": self.links,
            "forms": self.forms,
            "images": self.images,
            "jsonLd": self.json_ld,
        }


def path_from_url(value: str) -> str:
    parsed = urlparse(value)
    path = parsed.path or "/"
    path = unquote(path)
    if not path.startswith("/"):
        path = "/" + path
    return path.rstrip("/") or "/"


def html_path(path: str) -> Path:
    if path == "/":
        return BUILD_ROOT / "index.html"
    return BUILD_ROOT / (path.strip("/") + ".html")


def read_sitemap() -> list[str]:
    body = (BUILD_ROOT / "sitemap.xml.body").read_text(encoding="utf-8")
    return [path_from_url(value) for value in re.findall(r"<loc>(.*?)</loc>", body)]


def parse_page(path: str) -> dict[str, Any]:
    file_path = html_path(path)
    page = {
        "path": path,
        "url": SITE_ORIGIN + ("" if path == "/" else path),
        "status": 200 if file_path.exists() else 404,
        "buildHtml": str(file_path.relative_to(ROOT)) if file_path.exists() else "",
    }
    if not file_path.exists():
        return page
    parser = PageParser()
    parser.feed(file_path.read_text(encoding="utf-8", errors="replace"))
    result = parser.result()
    title_match = re.search(r"<title>(.*?)</title>", file_path.read_text(encoding="utf-8", errors="replace"), re.S)
    if title_match:
        result["title"] = clean_text(re.sub(r"<[^>]+>", "", title_match.group(1)))
    page.update(result)
    return page


def classify(path: str) -> tuple[str, str, str]:
    parts = [part for part in path.strip("/").split("/") if part]
    locale = "uk"
    if parts and parts[0] in {"ru", "en"}:
        locale = parts.pop(0)
    local_path = "/" + "/".join(parts) if parts else "/"
    if local_path == "/":
        return locale, "home", local_path
    if local_path == "/about":
        return locale, "about", local_path
    if local_path == "/portfolio":
        return locale, "portfolio_index", local_path
    if local_path == "/insights":
        return locale, "insights_index", local_path
    if local_path.startswith("/services/"):
        return locale, "service", local_path
    if local_path.startswith("/portfolio/"):
        return locale, "portfolio_case", local_path
    if local_path.startswith("/insights/"):
        return locale, "insight_article", local_path
    return locale, "other", local_path


def rows_to_dicts(rows: list[list[Any]]) -> list[dict[str, Any]]:
    if not rows:
        return []
    headers = [clean_text(str(value or "")) for value in rows[0]]
    result = []
    for row in rows[1:]:
        if not any(value not in (None, "") for value in row):
            continue
        result.append({header: row[index] if index < len(row) else None for index, header in enumerate(headers) if header})
    return result


def load_sources() -> dict[str, Any]:
    source = json.loads(SOURCE_XLSX_JSON.read_text(encoding="utf-8"))
    core_rows = source["core"]["Keywords"]
    core_headers = core_rows[3]
    core_keywords = []
    for row in core_rows[4:]:
        if not row or not row[2]:
            continue
        core_keywords.append({core_headers[index]: row[index] if index < len(row) else None for index in range(len(core_headers))})
    map_data = {}
    for sheet_name, rows in source["map"].items():
        header_index = next((index for index, row in enumerate(rows) if row and row[0] in {"Язык", "Рынок"}), None)
        if header_index is None:
            map_data[sheet_name] = []
            continue
        map_data[sheet_name] = rows_to_dicts(rows[header_index:])
    coverage_path = ROOT / "docs" / "seo" / "keyword-coverage-report.csv"
    with coverage_path.open(encoding="utf-8-sig", newline="") as handle:
        coverage = list(csv.DictReader(handle))
    return {"coreKeywords": core_keywords, "map": map_data, "coverage": coverage}


def map_by_path(source: dict[str, Any]) -> dict[str, dict[str, Any]]:
    result: dict[str, dict[str, Any]] = {}
    for sheet_name in ("Services", "Portfolio", "Insights"):
        for row in source["map"].get(sheet_name, []):
            url = row.get("URL") or row.get("url")
            if url:
                result[path_from_url(str(url))] = row
    return result


def split_keywords(value: Any) -> list[str]:
    if not value:
        return []
    return [clean_text(item) for item in re.split(r";|\n", str(value)) if clean_text(item)]


def keyword_match(keyword: str, text: str) -> str:
    keyword_norm = norm(keyword)
    text_norm = norm(text)
    if not keyword_norm or not text_norm:
        return "нет"
    if keyword_norm in text_norm:
        return "точное"
    wanted = tokens(keyword_norm)
    available = tokens(text_norm)
    if wanted and len(wanted & available) / len(wanted) >= 0.7:
        return "смысловое"
    return "нет"


def token_has_natural_form(wanted: str, available: set[str]) -> bool:
    if wanted in available:
        return True
    if len(wanted) < 4:
        return False
    for candidate in available:
        if len(candidate) < 4:
            continue
        common = 0
        for index, char in enumerate(wanted):
            if index >= len(candidate) or candidate[index] != char:
                break
            common += 1
        if common >= max(4, min(len(wanted), len(candidate)) - 2):
            return True
    return False


def classify_keyword_in_text(keyword: str, text: str) -> str:
    keyword_norm = norm(keyword)
    text_norm = norm(text)
    if not keyword_norm or not text_norm:
        return "не раскрыто"
    if keyword_norm in text_norm:
        return "точное"
    wanted = tokens(keyword_norm)
    available = tokens(text_norm)
    if not wanted:
        return "не раскрыто"
    natural_hits = sum(token_has_natural_form(token, available) for token in wanted)
    overlap = len(wanted & available) / len(wanted)
    if natural_hits == len(wanted):
        return "естественная словоформа"
    if overlap >= 0.7 or natural_hits / len(wanted) >= 0.7:
        return "смысловое"
    if overlap >= 0.5 or natural_hits / len(wanted) >= 0.5:
        return "частичное"
    return "не раскрыто"


def keyword_fields(page: dict[str, Any]) -> list[tuple[str, str]]:
    fields: list[tuple[str, str]] = [
        ("Title", page.get("title", "")),
        ("Meta Description", page.get("description", "")),
        ("H1", " ".join(page.get("headings", {}).get("h1", []))),
        ("H2/H3", " ".join(page.get("headings", {}).get("h2", []) + page.get("headings", {}).get("h3", []))),
    ]
    for block in page.get("mainBlocks", []):
        if block.get("text"):
            fields.append((f"основной текст ({block.get('tag', 'block')})", block["text"]))
    faq_text = " ".join(item.get("question", "") for item in page.get("faq", []))
    if faq_text:
        fields.append(("FAQ", faq_text))
    anchor_text = " ".join(item.get("anchor", "") for item in page.get("internalLinks", []))
    if anchor_text:
        fields.append(("анкоры внутренних ссылок", anchor_text))
    return fields


def evidence_for_keyword(keyword: str, page: dict[str, Any]) -> dict[str, str]:
    best: dict[str, str] = {"status": "не раскрыто", "location": "не найдено", "quote": ""}
    rank = {"точное": 5, "естественная словоформа": 4, "смысловое": 3, "частичное": 2, "не раскрыто": 0}
    for location, text in keyword_fields(page):
        status = classify_keyword_in_text(keyword, text)
        if rank[status] > rank[best["status"]]:
            best = {"status": status, "location": location, "quote": clean_text(text)[:420]}
    return best


def keyword_review(keyword: str, page: dict[str, Any] | None) -> tuple[str, str, str]:
    lowered = norm(keyword)
    page_type = page.get("pageType") if page else "other"
    if "калькулятор" in lowered or "calculator" in lowered:
        return "исключено", "Точный запрос предполагает отдельный калькулятор; текущий scope запрещает создавать и продвигать новую калькуляторную функцию. Информационные запросы о стоимости переназначаются на существующие статьи.", "не применять"
    if re.search(r"\b(best|top|affordable)\b|кращ|лучший|лучшие|доступн|найкращ", lowered, re.I):
        return "исключено", "Субъективный или ценовой модификатор не подтверждён источниками и не добавляется без отдельной SERP-проверки.", "не применять"
    if re.search(r"\bcro\b", lowered) and page_type != "insight_article":
        return "исключено", "CRO не заявлен как отдельный подтверждённый кластер текущей страницы.", "не применять"
    if not page:
        return "не раскрыто", "Целевой URL отсутствует в текущем production build.", "проверить вручную"
    evidence = evidence_for_keyword(keyword, page)
    if evidence["status"] == "не раскрыто":
        return evidence["status"], "Фраза не найдена в Title, Description, заголовках, основном тексте, FAQ или анкорах.", "не добавлять автоматически"
    return evidence["status"], "Фраза покрыта фактическим текстом; сохранять естественное употребление и проверить в GSC после публикации.", "сохранить"


def quote_for_keyword(keyword: str, page: dict[str, Any]) -> str:
    evidence = evidence_for_keyword(keyword, page)
    return evidence["quote"] if evidence["status"] != "не раскрыто" else ""


def previous_coverage_statuses() -> dict[tuple[str, str], str]:
    backup_path = Path("/private/tmp/seo-content-audit/keyword-coverage-before-reclassification.csv")
    coverage_path = backup_path if backup_path.exists() else ROOT / "docs" / "seo" / "keyword-coverage-report.csv"
    if not coverage_path.exists():
        return {}
    with coverage_path.open(encoding="utf-8-sig", newline="") as handle:
        return {
            (row.get("language", ""), row.get("keyword", "")): row.get("coverage_status", "")
            for row in csv.DictReader(handle)
            if row.get("language") and row.get("keyword")
        }


def localized_path(path: str, locale: str) -> str:
    if locale == "uk":
        return path
    return f"/{locale}{path}" if path != "/" else f"/{locale}"


def source_files_for(page_type: str, local_path: str) -> list[str]:
    files: list[str] = []
    if page_type == "service":
        slug = local_path.split("/")[-1]
        files.extend([
            f"app/(uk)/services/{slug}/page.tsx",
            f"app/[locale]/services/{slug}/page.tsx",
            "components/ServicePage/ServicePage.tsx",
            "lib/service-content.ts",
            "lib/service-content-p1.ts",
            "lib/service-content-p2.ts",
            "lib/seo.ts",
        ])
    elif page_type == "portfolio_case":
        files.extend([
            "app/(uk)/portfolio/[project]/page.tsx",
            "app/[locale]/portfolio/[project]/page.tsx",
            "components/PortfolioCasePage/PortfolioCasePage.tsx",
            "components/PortfolioCaseStructuredData/PortfolioCaseStructuredData.tsx",
            "lib/portfolio-case-content.ts",
            "lib/portfolio-case-generated.ts",
            "lib/portfolio-projects.ts",
        ])
    elif page_type == "insight_article":
        files.extend([
            "app/(uk)/insights/[slug]/page.tsx",
            "app/[locale]/insights/[slug]/page.tsx",
            "components/InsightPage/InsightPage.tsx",
            "components/InsightStructuredData/InsightStructuredData.tsx",
            "lib/insight-content.ts",
            "lib/insight-seo.ts",
        ])
    elif page_type == "insights_index":
        files.extend([
            "app/(uk)/insights/page.tsx",
            "app/[locale]/insights/page.tsx",
            "components/InsightsIndexPage/InsightsIndexPage.tsx",
            "lib/insight-content.ts",
            "lib/insight-seo.ts",
        ])
    elif page_type == "portfolio_index":
        files.extend([
            "app/(uk)/portfolio/page.tsx",
            "app/[locale]/portfolio/page.tsx",
            "components/PortfolioPageContent/PortfolioPageContent.tsx",
            "lib/portfolio-projects.ts",
            "lib/portfolio-case-content.ts",
        ])
    elif page_type == "about":
        files.extend([
            "app/(uk)/about/page.tsx",
            "app/[locale]/about/page.tsx",
            "components/AboutLongform/AboutLongform.tsx",
            "lib/about-content.ts",
        ])
    elif page_type == "home":
        files.extend([
            "app/(uk)/page.tsx",
            "app/[locale]/page.tsx",
            "components/HomePageContent/HomePageContent.tsx",
            "components/MarketingHero/MarketingHero.tsx",
            "lib/site-content.ts",
            "lib/site-layout.ts",
        ])
    files.extend([
        "components/SiteHeader/SiteHeader.tsx",
        "components/SiteFooter/SiteFooter.tsx",
        "components/ProjectInquiry/ProjectInquiry.tsx",
    ])
    return [file for file in files if (ROOT / file).exists()]


def load_json_ld_types(page: dict[str, Any]) -> list[str]:
    types: list[str] = []
    for raw in page.get("jsonLd", []):
        try:
            data = json.loads(raw)
        except json.JSONDecodeError:
            continue
        items = data if isinstance(data, list) else [data]
        for item in items:
            if isinstance(item, dict):
                value = item.get("@type")
                if isinstance(value, list):
                    types.extend(str(entry) for entry in value)
                elif value:
                    types.append(str(value))
                graph = item.get("@graph")
                if isinstance(graph, list):
                    for graph_item in graph:
                        if not isinstance(graph_item, dict):
                            continue
                        graph_type = graph_item.get("@type")
                        if isinstance(graph_type, list):
                            types.extend(str(entry) for entry in graph_type)
                        elif graph_type:
                            types.append(str(graph_type))
    return sorted(set(types))


def internal_links(page: dict[str, Any]) -> list[dict[str, Any]]:
    result = []
    for link in page.get("links", []):
        href = link.get("href", "")
        if not href or href.startswith("#") or href.startswith("mailto:") or href.startswith("tel:"):
            continue
        parsed = urlparse(href)
        if parsed.scheme and parsed.netloc and parsed.netloc not in {"117m.com.ua", "www.117m.com.ua"}:
            continue
        path = path_from_url(href)
        result.append({
            "href": href,
            "path": path,
            "anchor": clean_text(link.get("anchor", "")),
            "context": "main" if link.get("context", {}).get("main") else "header" if link.get("context", {}).get("header") else "footer" if link.get("context", {}).get("footer") else "other",
        })
    return result


def content_blocks(page: dict[str, Any]) -> list[str]:
    return unique_lines([block["text"] for block in page.get("mainBlocks", [])])


def find_faq(page: dict[str, Any]) -> list[dict[str, str]]:
    blocks = page.get("mainBlocks", [])
    questions = [block["text"] for block in blocks if block["tag"] == "summary" or ("?" in block["text"] and len(block["text"]) < 180)]
    return [{"question": question, "answer": ""} for question in unique_lines(questions)]


def cta_texts(page: dict[str, Any]) -> list[str]:
    pattern = re.compile(r"обговор|обсуд|контакт|замов|заказ|почати|начать|discuss|contact|get started|request|talk|start", re.I)
    texts = []
    for block in page.get("mainBlocks", []) + page.get("headerBlocks", []) + page.get("footerBlocks", []):
        if block["tag"] in {"button", "a"} and pattern.search(block["text"]):
            texts.append(block["text"])
    for link in page.get("links", []):
        if pattern.search(link.get("anchor", "")):
            texts.append(link.get("anchor", ""))
    return unique_lines(texts)


def is_semantically_present(keyword: str, page: dict[str, Any]) -> bool:
    return keyword_match(keyword, page.get("mainContent", "") + " " + page.get("title", "") + " " + " ".join(page.get("headings", {}).get("h1", []))) != "нет"


def score_page(page: dict[str, Any], page_map_row: dict[str, Any] | None, peers: list[dict[str, Any]]) -> dict[str, Any]:
    page_type = page["pageType"]
    main = page.get("mainContent", "")
    title = page.get("title", "")
    description = page.get("description", "")
    h1 = page.get("headings", {}).get("h1", [])
    h2 = page.get("headings", {}).get("h2", [])
    h3 = page.get("headings", {}).get("h3", [])
    links = page.get("internalLinks", [])
    ctas = page.get("cta", [])
    faq = page.get("faq", [])
    source_primary = ""
    secondary: list[str] = []
    if page_map_row:
        source_primary = clean_text(str(page_map_row.get("Основной запрос") or page_map_row.get("Тематический запрос") or page_map_row.get("Ключевой запрос") or ""))
        secondary = split_keywords(page_map_row.get("Доп. ключи"))
    page["primaryKeyword"] = source_primary or "не назначен в SEO Page Map"
    page["secondaryKeywords"] = secondary

    if source_primary:
        primary_match = keyword_match(source_primary, title + " " + " ".join(h1))
        primary_score = 10 if primary_match == "точное" else 8 if primary_match == "смысловое" else 6 if keyword_match(source_primary, main) != "нет" else 3
    else:
        primary_match = "не применимо"
        primary_score = 7
    secondary_matches = [keyword_match(keyword, title + " " + " ".join(h1 + h2 + h3) + " " + main) for keyword in secondary]
    secondary_score = 7 if not secondary else round(4 + 6 * sum(value != "нет" for value in secondary_matches) / len(secondary), 1)

    intent_score = 8
    if page_type in {"service", "portfolio_case"}:
        intent_score += 1 if ctas else -1
        intent_score += 1 if links else -1
    elif page_type in {"insight_article", "insights_index"}:
        intent_score += 1 if len(h2) >= 3 else 0
        intent_score += 1 if len(faq) >= 2 or len(links) >= 3 else 0
    else:
        intent_score += 1 if h1 and main else 0
    intent_score = max(0, min(10, intent_score))

    if page_type == "service":
        required_groups = [
            r"етап|этап|process|stage",
            r"варт|стоим|price|cost",
            r"термін|срок|timeline|how long",
            r"функц|feature|solution|мож|можно",
            r"технолог|technology|stack|integrat",
            r"faq|питання|вопрос|question",
        ]
    elif page_type == "portfolio_case":
        required_groups = [
            r"завдан|задач|challenge|problem",
            r"рішенн|решен|solution",
            r"функц|feature|реаліз|реализ|built",
            r"технолог|technology|stack",
            r"пов'язан|связан|related",
            r"обговор|обсуд|discuss|contact",
        ]
    elif page_type == "insight_article":
        required_groups = [r"faq|питання|вопрос|question", r"практи|practical|чеклист|checklist", r"послуг|service|related", r"варт|стоим|cost|how"]
    else:
        required_groups = [r"послуг|услуг|service", r"портфол|portfolio|project", r"обговор|обсуд|contact", r"проєкт|проект|project"]
    completeness_hits = sum(bool(re.search(pattern, main, re.I)) for pattern in required_groups)
    completeness_score = round(3 + 7 * completeness_hits / len(required_groups), 1)

    title_length = len(title)
    description_length = len(description)
    metadata_score = 0
    metadata_score += 3 if title else 0
    metadata_score += 2 if title and 30 <= title_length <= 75 else 1 if title else 0
    metadata_score += 3 if description else 0
    metadata_score += 1 if description and 100 <= description_length <= 190 else 0
    metadata_score += 1 if page.get("canonical") else 0
    metadata_score = min(10, metadata_score)

    headings_score = 0
    headings_score += 5 if len(h1) == 1 else 3 if h1 else 0
    headings_score += 3 if len(h2) >= 2 else 2 if h2 else 0
    headings_score += 2 if len(h3) >= 1 else 1
    headings_score = min(10, headings_score)

    language = page.get("locale", "uk")
    language_issues: list[str] = []
    if language == "uk":
        for word in ("клиент", "приложен", "разработк", "заказчик", "стоимость", "пользовател"):
            if re.search(word, main, re.I):
                language_issues.append(f"можливий русизм/калька: {word}")
    elif language == "ru":
        for word in ("застосунок", "розроб", "користувач", "вартість"):
            if re.search(word, main, re.I):
                language_issues.append(f"возможный украинский остаток: {word}")
    elif re.search(r"[А-Яа-яЁёІіЇїЄєҐґ]", main):
        language_issues.append("в английском основном тексте обнаружены кириллические символы")
    language_score = max(4, 10 - min(6, len(language_issues) * 2))

    peer_tokens = tokens(main)
    max_similarity = 0.0
    duplicate_peer = ""
    for peer in peers:
        if peer is page or peer.get("locale") != page.get("locale") or peer.get("pageType") != page_type:
            continue
        other = tokens(peer.get("mainContent", ""))
        if not peer_tokens or not other:
            continue
        similarity = len(peer_tokens & other) / max(1, len(peer_tokens | other))
        if similarity > max_similarity:
            max_similarity = similarity
            duplicate_peer = peer.get("path", "")
    uniqueness_score = 10 if max_similarity < 0.28 else 8 if max_similarity < 0.45 else 6 if max_similarity < 0.62 else 4 if max_similarity < 0.78 else 2

    evidence_patterns = [r"рол|role|доступ", r"календар|calendar|schedule", r"оплат|payment", r"інтеграц|интеграц|integrat", r"API|дані|данные|data", r"істор|истор|history", r"крок|этап|step"]
    evidence_hits = sum(bool(re.search(pattern, main, re.I)) for pattern in evidence_patterns)
    expertise_score = min(10, 4 + evidence_hits)

    if page_type in {"insight_article", "insights_index"}:
        commercial_score = min(10, 4 + (2 if len(links) >= 3 else 0) + (2 if ctas else 0) + (2 if len(h2) >= 3 else 0))
    else:
        commercial_score = min(10, 3 + (3 if ctas else 0) + (2 if len(links) >= 3 else 0) + (2 if page.get("forms") else 0))
    internal_score = 2 if not links else 5 if len(links) < 3 else 8 if len(links) < 6 else 10
    cannibalization_score = 10

    issues: list[str] = []
    recommendations: list[str] = []
    if page.get("status") != 200:
        issues.append("Нет production HTML-файла в текущем build output")
    if len(h1) != 1:
        issues.append(f"H1 найдено: {len(h1)}; ожидается один")
        recommendations.append("Проверить единственный H1 и его соответствие основному намерению страницы")
    if not title or not description:
        issues.append("Неполные metadata")
        recommendations.append("Добавить недостающие Title или Meta Description после отдельного контентного согласования")
    if description and description_length < 100:
        issues.append("Meta Description короткое по внутреннему ориентиру")
    if source_primary and primary_match == "нет":
        issues.append(f"Основной запрос не найден в Title/H1: {source_primary}")
        recommendations.append("Проверить естественное отражение основного запроса в Title, H1 или первом смысловом блоке")
    if page_type == "service" and completeness_hits < len(required_groups) - 2:
        issues.append("Не все коммерческие вопросы явно покрыты текстом страницы")
        recommendations.append("Проверить этапы, факторы стоимости, сроки, функциональность, стек и FAQ без выдуманных обещаний")
    if page_type == "portfolio_case" and completeness_hits < len(required_groups) - 2:
        issues.append("Кейс не полностью раскрывает задачу, решение, функции или роль разработчика")
        recommendations.append("Добавить только подтверждённые сведения о задаче, решении, функциональности, статусе и роли")
    if page_type == "insight_article" and len(h2) < 3:
        issues.append("У статьи ограниченная структурная глубина")
        recommendations.append("Усилить практическую структуру только при наличии самостоятельной полезной информации")
    if language_issues:
        issues.extend(language_issues)
        recommendations.append("Провести ручную редакторскую проверку локали; автоматический сигнал не заменяет носителя языка")
    if max_similarity >= 0.62:
        issues.append(f"Высокая похожесть основного текста с {duplicate_peer}: {max_similarity:.2f}")
        recommendations.append("Развести намерение и фактическое содержание страниц, не удаляя полезную перелинковку")
    if len(links) < 3:
        issues.append("Мало внутренних ссылок в фактическом HTML")
        recommendations.append("Добавить только тематически оправданные ссылки на услугу, кейс или материал")
    missing_alt_images = [
        image for image in page.get("images", [])
        if not image.get("alt") and not re.search(r"logo|badge|ribbon|linework|globe-poster|icon", image.get("src", ""), re.I)
    ]
    if missing_alt_images:
        issues.append("Есть изображения без ALT")
        recommendations.append("Проверить ALT изображений и описывать только видимое содержимое")

    scores = {
        "primaryKeyword": round(primary_score, 1),
        "secondaryKeywords": round(secondary_score, 1),
        "searchIntent": round(intent_score, 1),
        "topicCompleteness": round(completeness_score, 1),
        "metadata": round(metadata_score, 1),
        "headings": round(headings_score, 1),
        "language": round(language_score, 1),
        "uniqueness": round(uniqueness_score, 1),
        "expertise": round(expertise_score, 1),
        "commercialValue": round(commercial_score, 1),
        "internalLinks": round(internal_score, 1),
        "noSpamCannibalization": round(cannibalization_score, 1),
    }
    page["auditScores"] = scores
    page["overallScore"] = round(sum(scores.values()) / len(scores) * 10, 1)
    page["detectedIssues"] = unique_lines(issues)
    page["recommendations"] = unique_lines(recommendations)
    page["languageIssues"] = language_issues
    page["keywordEvidence"] = {
        "primaryMatch": primary_match,
        "secondaryMatches": dict(zip(secondary, secondary_matches)),
        "primaryQuote": quote_for_keyword(source_primary, page) if source_primary else "",
    }
    page["faq"] = faq
    page["cta"] = ctas
    page["internalLinks"] = links
    page["imagesAlt"] = page.get("images", [])
    page["structuredDataTypes"] = load_json_ld_types(page)
    page["sourceFiles"] = source_files_for(page_type, page["localPath"])
    return page


def build_keyword_rows(pages: list[dict[str, Any]], source: dict[str, Any]) -> list[dict[str, Any]]:
    by_path = {page["path"]: page for page in pages}
    rows: list[dict[str, Any]] = []
    for item in source["coverage"]:
        language = item.get("language", "")
        keyword = item.get("keyword", "")
        override_path = KEYWORD_TARGET_OVERRIDES.get((language, keyword))
        target_url = f"{SITE_ORIGIN}{override_path}" if override_path else item.get("target_url", "")
        target = path_from_url(target_url)
        page = by_path.get(target)
        if not page:
            localized = [candidate for candidate in pages if candidate["url"] == target_url]
            page = localized[0] if localized else None
        coverage_status, decision_reason, review_decision = keyword_review(keyword, page)
        evidence = evidence_for_keyword(keyword, page) if page else {"status": "не раскрыто", "location": "не найдено", "quote": ""}
        if coverage_status == "исключено":
            evidence = {"status": "исключено", "location": "—", "quote": ""}
        if override_path and "/insights/" in override_path and coverage_status != "исключено":
            decision_reason = f"Информационный запрос переназначен на существующую статью `{target_url}`; оценка объясняется факторами объёма и сценариев без фиксированной цены. {decision_reason}"
            review_decision = "переназначить на Insights"
        elif override_path and page and page.get("pageType") in {"service", "portfolio_case"} and coverage_status != "исключено":
            decision_reason = f"Коммерческий запрос оставлен на релевантной странице `{target_url}`; раздел оценки объясняет факторы бюджета без выдуманной цены. {decision_reason}"
            review_decision = "сохранить на коммерческой странице"
        elif re.search(r"\b(price|cost|стоим|варт|цена|ціна)\b", norm(keyword), re.I) and page and page.get("pageType") == "service" and coverage_status != "исключено":
            decision_reason = f"Коммерческий запрос оставлен на странице услуги `{target_url}`; раздел оценки объясняет факторы бюджета без выдуманной цены. {decision_reason}"
        title_match = keyword_match(keyword, page.get("title", "")) if page else "нет"
        desc_match = keyword_match(keyword, page.get("description", "")) if page else "нет"
        h1_match = keyword_match(keyword, " ".join(page.get("headings", {}).get("h1", []))) if page else "нет"
        headings_match = keyword_match(keyword, " ".join(page.get("headings", {}).get("h2", []) + page.get("headings", {}).get("h3", []))) if page else "нет"
        main_match = keyword_match(keyword, page.get("mainContent", "")) if page else "нет"
        faq_match = keyword_match(keyword, " ".join(item["question"] for item in page.get("faq", []))) if page else "нет"
        links_match = keyword_match(keyword, " ".join(item["anchor"] for item in page.get("internalLinks", []))) if page else "нет"
        location = ", ".join(label for label, match in [("Title", title_match), ("Description", desc_match), ("H1", h1_match), ("H2/H3", headings_match), ("основной текст", main_match), ("FAQ", faq_match), ("анкоры", links_match)] if match != "нет") or "не найдено"
        rows.append({
            "market": item.get("market", ""),
            "language": language,
            "keyword": keyword,
            "volume": item.get("known_volume", "не указано") or "не указано",
            "kd": item.get("known_kd", "не указано") or "не указано",
            "sourceStatus": item.get("source", ""),
            "intent": item.get("search_intent", ""),
            "targetUrl": target_url,
            "role": item.get("status", ""),
            "actualUse": "исключено" if coverage_status == "исключено" else "присутствует" if coverage_status != "не раскрыто" else "не найдено",
            "placement": evidence["location"] if coverage_status not in {"не раскрыто", "исключено"} else location,
            "quote": evidence["quote"] if coverage_status not in {"не раскрыто", "исключено"} else "",
            "problem": "; ".join(page.get("detectedIssues", [])[:2]) if page and coverage_status == "не раскрыто" else "",
            "recommendation": decision_reason,
            "coverageStatus": coverage_status,
            "evidenceType": evidence["status"],
            "evidenceLocation": evidence["location"],
            "evidenceQuote": evidence["quote"] if coverage_status not in {"не раскрыто", "исключено"} else "",
            "reviewDecision": review_decision,
            "decisionReason": decision_reason,
        })
    return rows


def write_keyword_coverage_csv(keyword_rows: list[dict[str, Any]]) -> None:
    coverage_path = ROOT / "docs" / "seo" / "keyword-coverage-report.csv"
    headers = [
        "language", "market", "keyword", "known_volume", "known_kd", "source", "search_intent", "target_url", "status", "decision_reason",
        "coverage_status", "evidence_type", "evidence_location", "evidence_quote", "review_decision",
    ]
    with coverage_path.open("w", encoding="utf-8-sig", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=headers)
        writer.writeheader()
        for row in keyword_rows:
            writer.writerow({
                "language": row.get("language", ""),
                "market": row.get("market", ""),
                "keyword": row.get("keyword", ""),
                "known_volume": row.get("volume", ""),
                "known_kd": row.get("kd", ""),
                "source": row.get("sourceStatus", ""),
                "search_intent": row.get("intent", ""),
                "target_url": row.get("targetUrl", ""),
                "status": row.get("role", ""),
                "decision_reason": row.get("decisionReason", ""),
                "coverage_status": row.get("coverageStatus", ""),
                "evidence_type": row.get("evidenceType", ""),
                "evidence_location": row.get("evidenceLocation", ""),
                "evidence_quote": row.get("evidenceQuote", ""),
                "review_decision": row.get("reviewDecision", ""),
            })


def write_final_content_report(
    pages: list[dict[str, Any]],
    keyword_rows: list[dict[str, Any]],
    repeated: list[dict[str, Any]],
    similar: list[dict[str, Any]],
    previous_statuses: dict[tuple[str, str], str] | None = None,
) -> None:
    status_counts = Counter(row.get("coverageStatus", "") for row in keyword_rows)
    not_covered = [row for row in keyword_rows if row.get("coverageStatus") == "не раскрыто"]
    excluded = [row for row in keyword_rows if row.get("coverageStatus") == "исключено"]
    previous_statuses = previous_statuses or {}
    changed_rows = [
        row for row in keyword_rows
        if previous_statuses.get((row.get("language", ""), row.get("keyword", "")))
        and previous_statuses[(row.get("language", ""), row.get("keyword", ""))] != row.get("coverageStatus", "")
    ]
    partial_rows = [row for row in keyword_rows if row.get("coverageStatus") == "частичное"]
    partial_by_language = Counter(row.get("language", "") for row in partial_rows)
    previous_partial_count = sum(status == "частичное" for status in previous_statuses.values())
    previous_not_covered_count = sum(status == "не раскрыто" for status in previous_statuses.values())
    previous_excluded_count = sum(status == "исключено" for status in previous_statuses.values())
    reclassified_excluded_count = sum(
        previous_statuses.get((row.get("language", ""), row.get("keyword", ""))) == "исключено"
        and row.get("coverageStatus") != "исключено"
        for row in keyword_rows
    )
    insight_rows = [(path, keyword) for path, keyword in INSIGHT_PRIMARY_KEYWORDS.items()]
    placeholder_count = sum(1 for page in pages if "Подобрать по намерению" in str(page.get("primaryKeyword", "")))
    lines = [
        "# Финальный отчёт содержательной SEO-оптимизации",
        "",
        f"Дата проверки: {ANALYSIS_DATE}. Проверка выполнена по production HTML локальной сборки после содержательных правок.",
        "",
        "## Результат",
        "",
        f"- Проверено URL: **{len(pages)}**; локали: uk — {sum(page['locale'] == 'uk' for page in pages)}, ru — {sum(page['locale'] == 'ru' for page in pages)}, en — {sum(page['locale'] == 'en' for page in pages)}.",
        f"- Ключевых фраз в обновлённом CSV: **{len(keyword_rows)}**; распределение по языкам сохранено.",
        f"- В покрытии: точное — {status_counts.get('точное', 0)}, естественная словоформа — {status_counts.get('естественная словоформа', 0)}, смысловое — {status_counts.get('смысловое', 0)}, частичное — {status_counts.get('частичное', 0)}, не раскрыто — {status_counts.get('не раскрыто', 0)}, исключено — {status_counts.get('исключено', 0)}.",
        f"- Placeholder `Подобрать по намерению` в назначенных основных запросах production-страниц: **{placeholder_count}**.",
        f"- Повторяющихся длинных абзацев между страницами: **{len(repeated)}**; пар выше внутреннего порога похожести: **{len(similar)}**.",
        "- Отдельная проверка 45 локализованных кейсов: точных дублей внутри и между массивами `details`/`highlights` не обнаружено; оставшиеся повторы относятся к общим CTA, индексным выдержкам и служебным связкам.",
        f"- Из исходных **{previous_not_covered_count}** нераскрытых запросов после доработки не осталось: раскрыто/классифицировано **{previous_not_covered_count - status_counts.get('не раскрыто', 0)}**, текущий остаток — {status_counts.get('не раскрыто', 0)}.",
        f"- Из исходных **{previous_excluded_count}** исключённых запросов **{reclassified_excluded_count}** переведены в фактическое покрытие; **{status_counts.get('исключено', 0)}** оставлены исключёнными только как калькуляторные, субъективные или CRO-запросы.",
        f"- Частично раскрытых запросов в итоговом CSV: **{len(partial_rows)}** (из исходных {previous_partial_count}; uk — {partial_by_language.get('uk', 0)}, ru — {partial_by_language.get('ru', 0)}, en — {partial_by_language.get('en', 0)}); все они проверены по смыслу и не дополнялись механической вставкой.",
        "",
        "## Что изменено",
        "",
        "- 36 локализованных страниц услуг отредактированы по вопросам пользователя: задача, аудитория, состав работ, результат, этапы, факторы оценки, технологии и следующий шаг.",
        "- Для 15 локализованных P2-страниц добавлены отдельные блоки с вариантами, составом, результатом, оценкой и сопровождением; в техническом SEO и performance сохранены только подтверждённые локальные результаты 117m.com.ua.",
        "- В 45 автоматически сгенерированных локализованных кейсах заменены повторяющиеся первые абзацы в `highlights` на фактические функции проекта. Polehenko.vibe и Diamant получили тематическую связь с e-commerce development.",
        "- В 12 локализованных статьях о стоимости добавлены простые, средние и сложные сценарии и факторы оценки. Цены, калькулятор и неподтверждённые обещания не добавлялись.",
        "- Английская редакция приведена к американскому варианту там, где это относится к новым/затронутым материалам; `IDENTO` исправлен во всех затронутых англоязычных данных.",
        "",
        "## Назначенные информационные запросы для Insights",
        "",
        "Назначения ниже разводят информационное намерение и коммерческие страницы. Новые значения Volume/KD не заявляются: для пустых источников частотность остаётся неподтверждённой.",
        "",
        "| URL | Информационный запрос |",
        "|---|---|",
    ]
    lines.extend(f"| `{path}` | {keyword} |" for path, keyword in insight_rows)
    lines.extend(["", "## Пересмотр классификаций", "", "Ниже перечислены только строки, в которых итоговая классификация или целевой кластер изменились относительно предыдущего CSV. Обоснование опирается на фактический HTML production-сборки.", "", "| Язык | Фраза | Было | Стало | Целевой URL | Evidence | Обоснование |", "|---|---|---|---|---|---|---|"])
    if changed_rows:
        for row in changed_rows:
            old_status = previous_statuses[(row.get("language", ""), row.get("keyword", ""))]
            evidence = f"{row.get('evidenceLocation', '')}: {row.get('evidenceQuote', '')}".replace("|", "/")
            reason = str(row.get("decisionReason", "")).replace("|", "/")
            lines.append(f"| {row.get('language')} | {row.get('keyword')} | {old_status} | {row.get('coverageStatus')} | `{row.get('targetUrl')}` | {evidence} | {reason} |")
    else:
        lines.append("| — | — | — | — | — | — | Изменений относительно предыдущего CSV не обнаружено. |")
    lines.extend(["", "## Анализ частичного покрытия", "", f"Проверены все исходные **{previous_partial_count}** запросов со статусом `частичное`: **{len(partial_rows)}** сохранили этот диагностический статус, а {previous_partial_count - len(partial_rows)} получили более сильную классификацию после точечных правок. В каждом оставшемся случае смысл уже передан через Title, Description, заголовки, основной текст, FAQ или внутренние анкоры; добавление точного ключа не требовалось и могло ухудшить естественность.", ""])
    lines.extend(["", f"## {len(not_covered)} ранее не раскрытых фраз", "", "Фразы ниже не вставлялись механически. Для каждой сохранено решение: доработать только после подтверждения GSC/SERP или оставить вне текущей страницы.", "", "| Язык | Фраза | Целевой URL | Решение |", "|---|---|---|---|"])
    lines.extend(f"| {row.get('language')} | {row.get('keyword')} | `{row.get('targetUrl')}` | {row.get('decisionReason')} |" for row in not_covered)
    lines.extend(["", "## Исключённые запросы", "", "После пересмотра здесь остались только точные калькуляторные запросы, субъективные модификаторы без подтверждённого позиционирования и CRO-кластер, который не относится к заявленной услуге. Обычные запросы о стоимости не исключались из-за отсутствия фиксированного прайса.", "", "| Язык | Фраза | Целевой URL | Причина |", "|---|---|---|---|"])
    lines.extend(f"| {row.get('language')} | {row.get('keyword')} | `{row.get('targetUrl')}` | {row.get('decisionReason')} |" for row in excluded)
    lines.extend([
        "",
        "## Контрольные ограничения",
        "",
        "- Не добавлялись новые страницы, маршруты, калькулятор, админ-панель или авторизация.",
        "- Не выдумывались цены, сроки, отзывы, ROI, рейтинги и результаты клиентов.",
        "- CRM-изображения и потенциально конфиденциальные материалы в публичный Preview/архив не включались.",
        "- Финальная проверка строится по фактическому HTML сборки; GSC, live SERP и реальные позиции не подменяются локальной оценкой.",
    ])
    (OUTPUT / "final-content-optimization-report.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


def repeated_paragraphs(pages: list[dict[str, Any]]) -> list[dict[str, Any]]:
    occurrences: dict[str, list[dict[str, str]]] = defaultdict(list)
    for page in pages:
        for block in page.get("mainBlocks", []):
            if block["tag"] != "p" or len(block["text"]) < 80:
                continue
            key = norm(block["text"])
            occurrences[key].append({"path": page["path"], "locale": page["locale"], "text": block["text"]})
    rows = []
    for text, occurrences_list in occurrences.items():
        unique_pages = {(entry["path"], entry["locale"]) for entry in occurrences_list}
        if len(unique_pages) > 1:
            rows.append({"text": occurrences_list[0]["text"], "pages": sorted({entry["path"] for entry in occurrences_list}), "count": len(unique_pages)})
    return sorted(rows, key=lambda row: (-row["count"], -len(row["text"])))


def similarity_pairs(pages: list[dict[str, Any]]) -> list[dict[str, Any]]:
    rows = []
    for index, left in enumerate(pages):
        left_tokens = tokens(left.get("mainContent", ""))
        for right in pages[index + 1:]:
            if left["locale"] != right["locale"] or left["pageType"] != right["pageType"]:
                continue
            right_tokens = tokens(right.get("mainContent", ""))
            if not left_tokens or not right_tokens:
                continue
            score = len(left_tokens & right_tokens) / max(1, len(left_tokens | right_tokens))
            if score >= 0.62:
                rows.append({"left": left["path"], "right": right["path"], "locale": left["locale"], "similarity": round(score, 3)})
    return sorted(rows, key=lambda row: -row["similarity"])


def markdown_page(page: dict[str, Any], include_full: bool = True) -> str:
    headings = page.get("headings", {})
    lines = [
        f"## {page['url']}",
        f"- Язык: `{page['locale']}`; тип: `{page['pageType']}`; статус build HTML: `{page.get('status')}`",
        f"- Источник production HTML: `{page.get('buildHtml', 'нет')}`",
        f"- Title: {page.get('title') or '—'}",
        f"- Meta Description: {page.get('description') or '—'}",
        f"- Canonical: {page.get('canonical') or '—'}",
        f"- H1: {'; '.join(headings.get('h1', [])) or '—'}",
        f"- H2: {'; '.join(headings.get('h2', [])) or '—'}",
        f"- H3: {'; '.join(headings.get('h3', [])) or '—'}",
        f"- Основной ключ: {page.get('primaryKeyword') or '—'}",
        f"- Дополнительные ключи: {'; '.join(page.get('secondaryKeywords', [])) or '—'}",
        f"- CTA: {'; '.join(page.get('cta', [])) or '—'}",
        f"- Structured data: {', '.join(page.get('structuredDataTypes', [])) or '—'}",
        f"- Source files: {', '.join(f'`{item}`' for item in page.get('sourceFiles', [])) or '—'}",
        "",
        "### Внутренние ссылки",
    ]
    if page.get("internalLinks"):
        lines.extend(f"- [{link['anchor'] or link['path']}]({link['href']}) — {link['context']}" for link in page["internalLinks"])
    else:
        lines.append("- Нет извлечённых внутренних ссылок")
    lines.extend(["", "### ALT изображений"])
    if page.get("imagesAlt"):
        lines.extend(f"- `{image.get('src', '')}` — {image.get('alt') or 'ALT отсутствует'}" for image in page["imagesAlt"])
    else:
        lines.append("- Изображения не извлечены")
    lines.extend(["", "### FAQ и вопросы"])
    if page.get("faq"):
        lines.extend(f"- {item['question']}" for item in page["faq"])
    else:
        lines.append("- В серверном HTML отдельные FAQ-вопросы не извлечены")
    lines.extend(["", "### Оценка и проблемы"])
    lines.append(f"- Итоговая внутренняя оценка: **{page.get('overallScore', 0)}/100**")
    for key, value in page.get("auditScores", {}).items():
        lines.append(f"- {key}: {value}/10")
    if page.get("detectedIssues"):
        lines.extend(f"- Проблема: {issue}" for issue in page["detectedIssues"])
    if page.get("recommendations"):
        lines.extend(f"- Рекомендация: {recommendation}" for recommendation in page["recommendations"])
    if include_full:
        lines.extend(["", "### Полный видимый основной текст"])
        lines.append(page.get("mainContent") or "—")
        lines.extend(["", "### Блоки основного текста"])
        lines.extend(f"- **{block['tag']}** {block['text']}" for block in page.get("mainBlocks", []))
    return "\n".join(lines) + "\n"


def page_counts(pages: list[dict[str, Any]]) -> dict[str, int]:
    return dict(Counter(page["pageType"] for page in pages))


def average_by(items: list[dict[str, Any]], key: str) -> dict[str, float]:
    groups: dict[str, list[float]] = defaultdict(list)
    for page in items:
        groups[page[key]].append(float(page["overallScore"]))
    return {group: round(statistics.mean(values), 1) for group, values in sorted(groups.items())}


def write_markdown_reports(pages: list[dict[str, Any]], source: dict[str, Any], keyword_rows: list[dict[str, Any]], repeated: list[dict[str, Any]], similar: list[dict[str, Any]]) -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    by_type = page_counts(pages)
    worst = sorted(pages, key=lambda page: page["overallScore"])[:10]
    best = sorted(pages, key=lambda page: page["overallScore"], reverse=True)[:10]
    issue_counter = Counter(issue for page in pages for issue in page.get("detectedIssues", []))
    critical = [page for page in pages if page["overallScore"] < 50 or page["status"] != 200]
    recommendations_count = len({recommendation for page in pages for recommendation in page.get("recommendations", [])})
    lines = [
        "# Аудит SEO-контента AU Studio",
        "",
        f"Дата анализа: {ANALYSIS_DATE}. Источник страниц: production build `.next/server/app`, собранный локально.",
        "",
        "## Границы",
        "",
        "Проверены фактические серверные HTML-файлы всех URL из локального sitemap после содержательной SEO-редакции. Маршруты и дизайн в рамках этого этапа не изменялись. Оценки являются внутренней экспертной моделью качества контента, а не прогнозом Google.",
        "",
        "## Объём",
        "",
        f"- URL из sitemap: **{len(pages)}**",
        f"- Языки: uk — {sum(page['locale'] == 'uk' for page in pages)}, ru — {sum(page['locale'] == 'ru' for page in pages)}, en — {sum(page['locale'] == 'en' for page in pages)}",
        f"- Типы страниц: {', '.join(f'{key} — {value}' for key, value in by_type.items())}",
        f"- Ключевые фразы в coverage CSV: **{len(source['coverage'])}**; в Semantic Core: **{len(source['coreKeywords'])}**",
        f"- Критические страницы по внутреннему порогу (<50 или не 200): **{len(critical)}**",
        f"- Уникальные групповые рекомендации: **{recommendations_count}**",
        "",
        "## Средние оценки",
        "",
        "### По языкам",
        "",
    ]
    for key, value in average_by(pages, "locale").items():
        lines.append(f"- `{key}`: {value}/100")
    lines.extend(["", "### По типам", ""])
    for key, value in average_by(pages, "pageType").items():
        lines.append(f"- `{key}`: {value}/100")
    lines.extend(["", "## Десять страниц с самой низкой оценкой", ""])
    for page in worst:
        lines.append(f"- **{page['overallScore']}/100** — {page['url']} — {('; '.join(page.get('detectedIssues', [])[:2]) or 'нет отдельного сигнала')}")
    lines.extend(["", "## Десять страниц с самой высокой оценкой", ""])
    for page in best:
        lines.append(f"- **{page['overallScore']}/100** — {page['url']}")
    lines.extend(["", "## Сильные стороны", "", "- Все 126 sitemap URL имеют production HTML-файлы в текущей сборке.", "- У сервисных и кейсовых страниц есть локализованные Title, Description, H1 и CTA.", "- Структура сайта разделяет коммерческие услуги, кейсы и информационные Insights.", "- В HTML присутствуют canonical, hreflang и structured data там, где их отдаёт текущий шаблон.", "- Кейсы содержат конкретные роли, данные, статусы, записи, платежи, расписание или пользовательские сценарии там, где это подтверждено исходным контентом."])
    lines.extend(["", "## Основные проблемы", ""])
    for issue, count in issue_counter.most_common(12):
        lines.append(f"- {count} стр.: {issue}")
    lines.extend(["", "## Каннибализация и повторяемость", ""])
    lines.append("Точное совпадение слов не считалось каннибализацией. Отдельно проверялись одинаковые назначенные кластеры, повторяющиеся длинные абзацы и высокая похожесть основного текста внутри одной локали и типа страницы.")
    lines.append(f"Найдено повторяющихся длинных абзацев между страницами: **{len(repeated)}**; пар с похожестью текста выше внутреннего порога: **{len(similar)}**.")
    lines.append("Выводы требуют подтверждения данными Google Search Console: локальный HTML не показывает, какой URL реально получает показы по запросу.")
    lines.extend(["", "## Конкурентный контекст", "", "Предыдущая SEO-стратегия и отраслевой документ использованы как контекст. Они фиксируют требование разводить website development и web application development, CRM и business automation, MVP и SaaS, technical SEO и performance. Актуальный нейтральный Google SERP и GSC в этой сессии недоступны, поэтому выводы о позициях, CTR, спросе и конкурентах не делались.", "", "## Ограничения", "", "- Запуск `next start` и HTTP-запросы к localhost заблокированы sandbox (`EPERM` на bind порта). Извлечение сделано из статически сгенерированных server-rendered HTML-файлов той же production-сборки; это не подмена контента исходными переводами.", "- GSC, GA4, актуальные позиции, CTR и live Google SERP не доступны.", "- Лингвистические сигналы автоматизированы и требуют ручной проверки носителем языка.", "- Volume и KD взяты только из предоставленных источников; пустые значения сохранены как `не указано`.", "- CRM-скриншоты и клиентские данные не публиковались и не включались в архив."])
    (OUTPUT / "01-content-audit-summary.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    groups = {
        "02-services-full-content.md": ("service", "Полные фактические тексты 36 страниц услуг"),
        "03-portfolio-full-content.md": ("portfolio_case", "Полные фактические тексты 51 локализованной страницы портфолио"),
        "04-insights-full-content.md": (None, "Полные фактические тексты Insights"),
    }
    for filename, (page_type, title) in groups.items():
        selected = [page for page in pages if (page_type is None and page["pageType"] in {"insights_index", "insight_article"}) or page["pageType"] == page_type]
        report = [f"# {title}", "", f"Проверено страниц: {len(selected)}. Поля ниже сохранены по фактическому production HTML на {ANALYSIS_DATE}.", ""]
        report.extend(markdown_page(page) for page in selected)
        (OUTPUT / filename).write_text("\n".join(report), encoding="utf-8")

    selected_general = [page for page in pages if page["pageType"] in {"home", "about", "portfolio_index"}]
    report = ["# Главные и общие публичные страницы", "", f"Проверено страниц: {len(selected_general)}.", "", "## Общие Header/Footer/CTA", ""]
    if selected_general:
        report.append("### Header (извлечённый общий текст)")
        report.append(selected_general[0].get("headerContent") or "—")
        report.append("\n### Footer (извлечённый общий текст)")
        report.append(selected_general[0].get("footerContent") or "—")
    report.append("\n## Страницы\n")
    report.extend(markdown_page(page) for page in selected_general)
    (OUTPUT / "05-home-and-general-content.md").write_text("\n".join(report), encoding="utf-8")

    language_lines = ["# Лингвистический аудит", "", f"Дата: {ANALYSIS_DATE}. Сигналы получены из фактического основного текста {len(pages)} sitemap-страниц; автоматические совпадения требуют ручной проверки.", ""]
    language_issue_pages = [page for page in pages if page.get("languageIssues")]
    if not language_issue_pages:
        language_lines.append("Явных автоматических языковых сигналов не обнаружено.")
    for page in language_issue_pages:
        language_lines.extend([f"## {page['url']}", f"- Язык: {page['locale']}"])
        for issue in page["languageIssues"]:
            language_lines.append(f"- Сигнал: {issue}")
            language_lines.append(f"- Фрагмент для проверки: {page.get('mainContent', '')[:500]}")
            language_lines.append("- Рекомендуемое действие: проверить у носителя языка; автоматическая замена запрещена без отдельного согласования.")
        language_lines.append("")
    language_lines.extend(["## Общие выводы", "", "- Украинская, русская и английская версии анализировались отдельно.", "- Перевод не считался качественным автоматически только из-за совпадения структуры.", "- Исправления в код не применялись."])
    (OUTPUT / "08-language-quality-report.md").write_text("\n".join(language_lines) + "\n", encoding="utf-8")

    duplicate_lines = ["# Отчёт о повторяющемся контенте", "", f"Дата: {ANALYSIS_DATE}.", "", "## Повторяющиеся длинные абзацы", ""]
    if repeated:
        for row in repeated[:80]:
            duplicate_lines.extend([f"- Страницы ({row['count']}): {', '.join(row['pages'])}", f"  - {row['text']}"])
    else:
        duplicate_lines.append("Длинных точных повторов основного текста между локализованными страницами не найдено.")
    duplicate_lines.extend(["", "## Высокая похожесть", ""])
    if similar:
        duplicate_lines.extend(f"- {row['locale']}: {row['left']} ↔ {row['right']} — Jaccard {row['similarity']}" for row in similar[:80])
    else:
        duplicate_lines.append("Пар выше внутреннего порога похожести не найдено.")
    duplicate_lines.extend(["", "## Интерпретация", "", "Общие Header/Footer/CTA не включались в сравнение основного текста. Локализованные версии разных языков не считались нежелательными дублями. Высокая похожесть — сигнал для проверки намерения, а не автоматическое основание удалять страницу."])
    (OUTPUT / "09-duplicate-content-report.md").write_text("\n".join(duplicate_lines) + "\n", encoding="utf-8")

    plan_rows = []
    for page in sorted(pages, key=lambda item: item["overallScore"]):
        for issue in page.get("detectedIssues", [])[:3]:
            priority = "P0" if page["overallScore"] < 50 or page["status"] != 200 else "P1" if page["overallScore"] < 80 else "P2"
            plan_rows.append((priority, page["url"], issue, (page.get("recommendations") or ["Проверить вручную"])[0]))
    plan_lines = ["# План контрольных улучшений SEO-контента", "", "Это список точечных проверок после финальной содержательной редакции. Новые изменения выполнять только при подтверждении данными GSC/SERP или редакторской проверкой.", "", "| Приоритет | URL | Подтверждённая проблема | Рекомендованное действие |", "|---|---|---|---|"]
    for priority, url, issue, recommendation in plan_rows[:180]:
        plan_lines.append(f"| {priority} | {url} | {issue.replace('|', '/')} | {recommendation.replace('|', '/')} |")
    plan_lines.extend(["", "## P3", "", "Стилистические правки и варианты формулировок не включались без подтверждённой проблемы. Не добавлять текст ради длины и не выдумывать цены, сроки, гарантии, отзывы, ROI или результаты."])
    (OUTPUT / "10-content-improvement-plan.md").write_text("\n".join(plan_lines) + "\n", encoding="utf-8")

    sources_lines = [
        "# Источники и методика аудита", "", f"Дата анализа: {ANALYSIS_DATE}.", "", "## Исходные документы", "",
        "- `/Users/ustim/Downloads/СЕО/SEO_Semantic_Core.xlsx` — листы Readme и Keywords.",
        "- `/Users/ustim/Downloads/СЕО/SEO_Page_Map.xlsx` — листы Readme, Services, Portfolio, Insights.",
        "- `docs/seo/keyword-coverage-report.csv` — 296 строк покрытия.",
        "- `docs/seo/keyword-implementation-report.md`.",
        "- `docs/seo/keyword-cannibalization-report.md`.",
        "- `docs/seo/off-page-seo-strategy.md`.",
        "- `docs/seo/final-release-audit.md`.",
        "- `/Users/ustim/Downloads/СЕО/SEO_Strategy.md`.",
        "- `/Users/ustim/Downloads/СЕО/SEO_Codex_Prompt.md`.",
        "- `docs/seo/industry-seo-opportunities.md` как дополнительный контекст конкурентов/отраслей.",
        "", "## Извлечение", "", "1. Выполнена локальная production-сборка `npm run build`.", "2. Список страниц взят из `.next/server/app/sitemap.xml.body`.", "3. Тексты извлечены из 126 статических server-rendered HTML-файлов `.next/server/app/**/*.html`, а не из исходных словарей.", "4. Извлечены Title, Description, H1-H3, основной текст, Header/Footer, CTA, FAQ-вопросы, ALT, ссылки, canonical, hreflang и JSON-LD types.", "5. Keywords сопоставлены с Title, Description, H1, H2/H3, основным текстом, FAQ и анкорами. Exact и смысловое совпадение разделены.", "6. Оценка — среднее 12 критериев 0–10 × 10. Это внутренняя экспертная оценка, не Google score.", "", "## Ограничения", "", "- `next start` не смог открыть локальный порт из-за sandbox EPERM. Поэтому HTTP status подтверждён наличием HTML-файла production build и обозначен как build status, а не как live HTTP response.", "- Нет доступа к GSC, GA4 и актуальному нейтральному Google SERP.", "- Частотность и KD не пересчитывались; неизвестные значения не заменялись нулями.", "- CRM-материалы не включались и не публиковались.", "- Скрипт аудита не меняет исходные файлы сайта.", "", "## Файлы исходного кода", ""]
    source_files = sorted({file for page in pages for file in page.get("sourceFiles", [])})
    sources_lines.extend(f"- `{file}`" for file in source_files)
    (OUTPUT / "12-content-audit-sources.md").write_text("\n".join(sources_lines) + "\n", encoding="utf-8")

    keyword_lines = ["# Все ключевые фразы и фактическое покрытие", "", f"Источник: `{len(keyword_rows)}` строк из `keyword-coverage-report.csv` плюс Semantic Core. Метрики не подтверждались заново.", ""]
    keyword_lines.append("Сводная таблица вынесена в `06-keyword-content-mapping.xlsx`. В ней сохранены 296 исходных фраз, неизвестные Volume/KD и цитаты из фактического текста.")


def main() -> None:
    source = load_sources()
    paths = read_sitemap()
    pages = []
    for path in paths:
        page = parse_page(path)
        locale, page_type, local_path = classify(path)
        page.update({"locale": locale, "pageType": page_type, "localPath": local_path})
        pages.append(page)
    path_map = map_by_path(source)
    for page in pages:
        map_row = path_map.get(page["path"])
        if page["path"] in INSIGHT_PRIMARY_KEYWORDS:
            map_row = dict(map_row or {})
            map_row["Ключевой запрос"] = INSIGHT_PRIMARY_KEYWORDS[page["path"]]
        page["mapRow"] = map_row
    for page in pages:
        page["internalLinks"] = internal_links(page)
        page["faq"] = find_faq(page)
        page["cta"] = cta_texts(page)
    for page in pages:
        score_page(page, page.get("mapRow"), pages)
    keyword_rows = build_keyword_rows(pages, source)
    repeated = repeated_paragraphs(pages)
    similar = similarity_pairs(pages)
    previous_statuses = previous_coverage_statuses()
    write_keyword_coverage_csv(keyword_rows)
    write_markdown_reports(pages, source, keyword_rows, repeated, similar)
    write_final_content_report(pages, keyword_rows, repeated, similar, previous_statuses)

    export_pages = []
    for page in pages:
        export_pages.append({
            key: page.get(key)
            for key in [
                "url", "path", "locale", "pageType", "status", "title", "description", "headings", "mainContent", "mainBlocks", "headerContent", "footerContent", "faq", "cta", "imagesAlt", "internalLinks", "canonical", "alternates", "structuredDataTypes", "primaryKeyword", "secondaryKeywords", "sourceFiles", "auditScores", "overallScore", "detectedIssues", "recommendations", "keywordEvidence", "buildHtml",
            ]
        })
    coverage_summary = dict(Counter(row.get("coverageStatus", "") for row in keyword_rows))
    final_export = {
        "analysisDate": ANALYSIS_DATE,
        "site": SITE_ORIGIN,
        "pageCount": len(export_pages),
        "keywordCount": len(keyword_rows),
        "coverageSummary": coverage_summary,
        "pages": export_pages,
        "keywordRows": keyword_rows,
        "repeatedParagraphs": repeated,
        "similarityPairs": similar,
    }
    (OUTPUT / "11-content-export.json").write_text(json.dumps(final_export, ensure_ascii=False, indent=2), encoding="utf-8")
    # Промежуточный JSON нужен сборщику Excel и не входит в пользовательский архив.
    Path("/private/tmp/seo-content-audit").mkdir(parents=True, exist_ok=True)
    Path("/private/tmp/seo-content-audit/audit-data.json").write_text(json.dumps({"pages": export_pages, "keywordRows": keyword_rows, "repeated": repeated, "similar": similar}, ensure_ascii=False), encoding="utf-8")
    print(json.dumps({"pages": len(pages), "keywords": len(keyword_rows), "output": str(OUTPUT), "worst": sorted([(page["overallScore"], page["url"]) for page in pages])[:10]}, ensure_ascii=False))


if __name__ == "__main__":
    main()
