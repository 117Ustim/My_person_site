import type { InsightSlug } from '../../lib/insight-content'

type InsightDecorationProps = {
  slug: InsightSlug | 'ecommerce-development' | 'mvp-development' | 'saas-development' | 'website-redesign' | 'website-maintenance' | 'technical-seo' | 'website-speed'
  className: string
}

export default function InsightDecoration({ slug, className }: InsightDecorationProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" focusable="false" viewBox="0 0 144 172">
      {slug === 'custom-crm-guide' ? (
        <>
          <path d="M72 42V57M72 57L35 75M72 57L108 75M35 98V117H108V98" stroke="var(--color-text)" strokeOpacity="0.24" />
          <rect x="53" y="16" width="38" height="27" rx="3" stroke="var(--color-accent)" strokeOpacity="0.48" />
          <circle cx="64" cy="26" r="4" stroke="var(--color-accent)" strokeOpacity="0.55" />
          <path d="M73 24H83M73 30H81" stroke="var(--color-text)" strokeOpacity="0.3" strokeLinecap="round" />
          <rect x="22" y="73" width="27" height="27" rx="3" stroke="var(--color-text)" strokeOpacity="0.34" />
          <rect x="95" y="73" width="27" height="27" rx="3" stroke="var(--color-text)" strokeOpacity="0.34" />
          <circle cx="35.5" cy="83" r="3" stroke="var(--color-text)" strokeOpacity="0.35" />
          <circle cx="108.5" cy="83" r="3" stroke="var(--color-text)" strokeOpacity="0.35" />
          <path d="M30 92H41M103 92H114M58 130H86" stroke="var(--color-accent)" strokeOpacity="0.35" strokeLinecap="round" />
          <circle cx="72" cy="117" r="3" fill="var(--color-accent)" fillOpacity="0.5" />
        </>
      ) : null}

      {slug === 'auto-service-crm-guide' ? (
        <>
          <path d="M24 83L30 65L41 61L51 45C53 42 56 40 60 40H86C90 40 93 42 95 45L105 61L117 65L122 83V94H24V83Z" stroke="var(--color-text)" strokeOpacity="0.34" strokeLinejoin="round" />
          <path d="M45 61L54 46H70V61M77 46H86L96 61M32 71H43M104 71H115" stroke="var(--color-text)" strokeOpacity="0.28" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="43" cy="94" r="8" stroke="var(--color-accent)" strokeOpacity="0.5" />
          <circle cx="103" cy="94" r="8" stroke="var(--color-accent)" strokeOpacity="0.5" />
          <path d="M72 103V115M72 115H39V124M72 115H105V124" stroke="var(--color-text)" strokeOpacity="0.28" strokeDasharray="2 4" strokeLinecap="round" />
          <rect x="18" y="124" width="42" height="30" rx="3" stroke="var(--color-text)" strokeOpacity="0.32" />
          <path d="M27 133H50M27 139H44M27 145H46" stroke="var(--color-text)" strokeOpacity="0.28" strokeLinecap="round" />
          <path d="M83 124H126V154H83Z" stroke="var(--color-text)" strokeOpacity="0.32" strokeLinejoin="round" />
          <path d="M91 133H118M91 139H118" stroke="var(--color-text)" strokeOpacity="0.28" strokeLinecap="round" />
          <rect x="91" y="144" width="10" height="6" rx="1" stroke="var(--color-accent)" strokeOpacity="0.48" />
          <rect x="106" y="144" width="12" height="6" rx="1" stroke="var(--color-text)" strokeOpacity="0.3" />
          <circle cx="72" cy="115" r="3" fill="var(--color-accent)" fillOpacity="0.48" />
        </>
      ) : null}

      {slug === 'crm-development-cost' ? (
        <>
          <rect x="31" y="19" width="82" height="112" rx="5" stroke="var(--color-text)" strokeOpacity="0.32" />
          <path d="M43 37H82M43 48H101" stroke="var(--color-text)" strokeOpacity="0.28" strokeLinecap="round" />
          <circle cx="54" cy="74" r="10" stroke="var(--color-accent)" strokeOpacity="0.55" />
          <path d="M54 64A10 10 0 0 1 63.7 71.5" stroke="var(--color-accent)" strokeOpacity="0.8" strokeWidth="2" />
          <path d="M74 70H101M74 79H94M43 101H101M43 111H76" stroke="var(--color-text)" strokeOpacity="0.28" strokeLinecap="round" />
          <circle cx="94" cy="112" r="10" stroke="var(--color-accent)" strokeOpacity="0.38" />
          <path d="M94 107V117M90.5 109H96C98 109 98 112 96 112H92C90 112 90 115 92 115H97" stroke="var(--color-text)" strokeOpacity="0.4" strokeLinecap="round" />
        </>
      ) : null}

      {slug === 'website-development-cost' ? (
        <>
          <rect x="20" y="29" width="104" height="78" rx="4" stroke="var(--color-text)" strokeOpacity="0.34" />
          <path d="M20 43H124M31 36H32M38 36H39M45 36H46" stroke="var(--color-text)" strokeOpacity="0.4" strokeLinecap="round" />
          <rect x="31" y="54" width="34" height="41" rx="2" stroke="var(--color-accent)" strokeOpacity="0.44" />
          <path d="M39 65H57M39 71H54M39 83H57" stroke="var(--color-text)" strokeOpacity="0.3" strokeLinecap="round" />
          <rect x="73" y="54" width="39" height="16" rx="2" stroke="var(--color-text)" strokeOpacity="0.3" />
          <rect x="73" y="78" width="17" height="17" rx="2" stroke="var(--color-text)" strokeOpacity="0.3" />
          <rect x="95" y="78" width="17" height="17" rx="2" stroke="var(--color-text)" strokeOpacity="0.3" />
          <path d="M72 120H104M88 107V120" stroke="var(--color-accent)" strokeOpacity="0.42" strokeLinecap="round" />
        </>
      ) : null}

      {slug === 'ecommerce-development' ? (
        <>
          <rect x="18" y="22" width="108" height="82" rx="4" stroke="var(--color-text)" strokeOpacity="0.3" />
          <path d="M18 38H126M29 30H30M36 30H37M43 30H44" stroke="var(--color-text)" strokeOpacity="0.34" strokeLinecap="round" />
          <rect x="28" y="49" width="28" height="30" rx="2" stroke="var(--color-accent)" strokeOpacity="0.42" />
          <path d="M34 69L40 59L45 65L50 57" stroke="var(--color-text)" strokeOpacity="0.32" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="64" y="49" width="24" height="20" rx="2" stroke="var(--color-text)" strokeOpacity="0.28" />
          <rect x="96" y="49" width="19" height="20" rx="2" stroke="var(--color-text)" strokeOpacity="0.28" />
          <path d="M64 76H88M96 76H115M29 89H76" stroke="var(--color-text)" strokeOpacity="0.27" strokeLinecap="round" />
          <path d="M85 116H100L108 138H78L74 122H85M82 122H105" stroke="var(--color-accent)" strokeOpacity="0.43" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="84" cy="146" r="3" stroke="var(--color-text)" strokeOpacity="0.34" />
          <circle cx="101" cy="146" r="3" stroke="var(--color-text)" strokeOpacity="0.34" />
          <path d="M43 104V116H66" stroke="var(--color-text)" strokeOpacity="0.24" strokeDasharray="2 4" strokeLinecap="round" />
          <circle cx="66" cy="116" r="2.5" fill="var(--color-accent)" fillOpacity="0.45" />
        </>
      ) : null}

      {slug === 'mvp-development' ? (
        <>
          <rect x="18" y="28" width="34" height="34" rx="4" stroke="var(--color-text)" strokeOpacity="0.3" />
          <path d="M27 45H43M35 37V53" stroke="var(--color-accent)" strokeOpacity="0.45" strokeLinecap="round" />
          <path d="M52 45H68" stroke="var(--color-text)" strokeOpacity="0.28" strokeDasharray="2 4" strokeLinecap="round" />
          <rect x="68" y="18" width="57" height="74" rx="4" stroke="var(--color-text)" strokeOpacity="0.34" />
          <path d="M68 33H125M78 26H79M84 26H85M90 26H91" stroke="var(--color-text)" strokeOpacity="0.34" strokeLinecap="round" />
          <rect x="78" y="44" width="37" height="15" rx="2" stroke="var(--color-accent)" strokeOpacity="0.42" />
          <path d="M78 68H115M78 76H105" stroke="var(--color-text)" strokeOpacity="0.27" strokeLinecap="round" />
          <path d="M97 92V109C97 117 87 119 75 119H56" stroke="var(--color-text)" strokeOpacity="0.27" strokeDasharray="2 4" strokeLinecap="round" />
          <rect x="20" y="104" width="36" height="31" rx="4" stroke="var(--color-text)" strokeOpacity="0.32" />
          <path d="M28 114H48M28 121H44" stroke="var(--color-text)" strokeOpacity="0.27" strokeLinecap="round" />
          <circle cx="67" cy="119" r="4" stroke="var(--color-accent)" strokeOpacity="0.45" />
          <path d="M78 119H87" stroke="var(--color-accent)" strokeOpacity="0.38" strokeLinecap="round" />
        </>
      ) : null}

      {slug === 'saas-development' ? (
        <>
          <rect x="25" y="17" width="94" height="75" rx="5" stroke="var(--color-text)" strokeOpacity="0.34" />
          <path d="M25 33H119M36 25H37M43 25H44M50 25H51" stroke="var(--color-text)" strokeOpacity="0.36" strokeLinecap="round" />
          <rect x="36" y="44" width="25" height="35" rx="3" stroke="var(--color-accent)" strokeOpacity="0.44" />
          <circle cx="48.5" cy="55" r="5" stroke="var(--color-accent)" strokeOpacity="0.5" />
          <path d="M42 67H55M42 73H52M70 47H108M70 55H101M70 66H108M70 74H96" stroke="var(--color-text)" strokeOpacity="0.28" strokeLinecap="round" />
          <path d="M72 92V109M72 109H41V119M72 109H103V119" stroke="var(--color-text)" strokeOpacity="0.28" strokeDasharray="2 4" strokeLinecap="round" />
          <rect x="22" y="119" width="39" height="31" rx="4" stroke="var(--color-text)" strokeOpacity="0.32" />
          <rect x="83" y="119" width="39" height="31" rx="4" stroke="var(--color-text)" strokeOpacity="0.32" />
          <circle cx="34" cy="131" r="4" stroke="var(--color-accent)" strokeOpacity="0.46" />
          <circle cx="95" cy="131" r="4" stroke="var(--color-accent)" strokeOpacity="0.46" />
          <path d="M42 130H53M42 137H52M103 130H114M103 137H113" stroke="var(--color-text)" strokeOpacity="0.27" strokeLinecap="round" />
          <circle cx="72" cy="109" r="3" fill="var(--color-accent)" fillOpacity="0.46" />
        </>
      ) : null}

      {slug === 'website-redesign' ? (
        <>
          <rect x="13" y="29" width="52" height="65" rx="4" stroke="var(--color-text)" strokeOpacity="0.27" />
          <path d="M13 42H65M22 35H23M28 35H29M34 35H35" stroke="var(--color-text)" strokeOpacity="0.3" strokeLinecap="round" />
          <path d="M22 54H55M22 61H49M22 68H53M22 79H42" stroke="var(--color-text)" strokeOpacity="0.25" strokeLinecap="round" />
          <path d="M66 62H77M73 58L77 62L73 66" stroke="var(--color-accent)" strokeOpacity="0.48" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="80" y="19" width="52" height="75" rx="4" stroke="var(--color-text)" strokeOpacity="0.35" />
          <path d="M80 33H132M89 26H90M95 26H96M101 26H102" stroke="var(--color-text)" strokeOpacity="0.37" strokeLinecap="round" />
          <rect x="89" y="43" width="34" height="15" rx="2" stroke="var(--color-accent)" strokeOpacity="0.46" />
          <path d="M89 66H123M89 73H118M89 82H108" stroke="var(--color-text)" strokeOpacity="0.29" strokeLinecap="round" />
          <path d="M72 101V117H44V129M72 117H100V129" stroke="var(--color-text)" strokeOpacity="0.25" strokeDasharray="2 4" strokeLinecap="round" />
          <circle cx="72" cy="101" r="3" fill="var(--color-accent)" fillOpacity="0.45" />
          <rect x="27" y="129" width="34" height="23" rx="3" stroke="var(--color-text)" strokeOpacity="0.3" />
          <rect x="83" y="129" width="34" height="23" rx="3" stroke="var(--color-text)" strokeOpacity="0.3" />
          <path d="M35 138H53M35 144H49M91 138H109M91 144H105" stroke="var(--color-text)" strokeOpacity="0.25" strokeLinecap="round" />
          <circle cx="55" cy="48" r="2" fill="var(--color-accent)" fillOpacity="0.45" />
        </>
      ) : null}

      {slug === 'website-maintenance' ? (
        <>
          <rect x="17" y="19" width="110" height="75" rx="4" stroke="var(--color-text)" strokeOpacity="0.33" />
          <path d="M17 34H127M28 26H29M35 26H36M42 26H43" stroke="var(--color-text)" strokeOpacity="0.36" strokeLinecap="round" />
          <rect x="28" y="45" width="88" height="15" rx="3" stroke="var(--color-text)" strokeOpacity="0.27" />
          <circle cx="38" cy="52.5" r="3" stroke="var(--color-accent)" strokeOpacity="0.54" />
          <path d="M47 50H72M47 55H66" stroke="var(--color-text)" strokeOpacity="0.28" strokeLinecap="round" />
          <rect x="28" y="68" width="88" height="15" rx="3" stroke="var(--color-text)" strokeOpacity="0.27" />
          <circle cx="38" cy="75.5" r="3" stroke="var(--color-accent)" strokeOpacity="0.46" />
          <path d="M47 73H78M47 78H68" stroke="var(--color-text)" strokeOpacity="0.28" strokeLinecap="round" />
          <path d="M72 101V116M72 116H43V128M72 116H101V128" stroke="var(--color-text)" strokeOpacity="0.25" strokeDasharray="2 4" strokeLinecap="round" />
          <circle cx="72" cy="101" r="3" fill="var(--color-accent)" fillOpacity="0.44" />
          <rect x="25" y="128" width="36" height="24" rx="3" stroke="var(--color-text)" strokeOpacity="0.3" />
          <rect x="83" y="128" width="36" height="24" rx="3" stroke="var(--color-text)" strokeOpacity="0.3" />
          <path d="M34 136H52M34 143H47M92 136H109M92 143H104" stroke="var(--color-text)" strokeOpacity="0.27" strokeLinecap="round" />
          <circle cx="108" cy="52" r="2" fill="var(--color-accent)" fillOpacity="0.5" />
        </>
      ) : null}

      {slug === 'mobile-app-development-cost' ? (
        <>
          <rect x="47" y="13" width="50" height="117" rx="8" stroke="var(--color-text)" strokeOpacity="0.38" />
          <path d="M64 23H80" stroke="var(--color-text)" strokeOpacity="0.38" strokeLinecap="round" />
          <rect x="56" y="34" width="32" height="27" rx="3" stroke="var(--color-accent)" strokeOpacity="0.5" />
          <circle cx="72" cy="47.5" r="5" stroke="var(--color-accent)" strokeOpacity="0.55" />
          <path d="M56 72H88M56 80H83M56 90H88" stroke="var(--color-text)" strokeOpacity="0.3" strokeLinecap="round" />
          <rect x="56" y="101" width="32" height="14" rx="7" stroke="var(--color-accent)" strokeOpacity="0.48" />
          <circle cx="72" cy="123" r="1.5" fill="var(--color-text)" fillOpacity="0.45" />
          <path d="M30 49H42M102 91H114" stroke="var(--color-text)" strokeOpacity="0.22" strokeDasharray="2 4" strokeLinecap="round" />
          <circle cx="27" cy="49" r="3" stroke="var(--color-accent)" strokeOpacity="0.45" />
          <circle cx="117" cy="91" r="3" stroke="var(--color-accent)" strokeOpacity="0.45" />
        </>
      ) : null}

      {slug === 'web-application-development-cost' ? (
        <>
          <rect x="17" y="23" width="110" height="79" rx="4" stroke="var(--color-text)" strokeOpacity="0.34" />
          <path d="M17 38H127M28 30H29M35 30H36M42 30H43" stroke="var(--color-text)" strokeOpacity="0.38" strokeLinecap="round" />
          <rect x="28" y="50" width="22" height="40" rx="2" stroke="var(--color-text)" strokeOpacity="0.32" />
          <circle cx="39" cy="59" r="4" stroke="var(--color-accent)" strokeOpacity="0.55" />
          <path d="M34 70H44M34 77H44M34 84H41" stroke="var(--color-text)" strokeOpacity="0.26" strokeLinecap="round" />
          <rect x="59" y="50" width="57" height="18" rx="2" stroke="var(--color-accent)" strokeOpacity="0.4" />
          <rect x="59" y="76" width="25" height="14" rx="2" stroke="var(--color-text)" strokeOpacity="0.28" />
          <rect x="91" y="76" width="25" height="14" rx="2" stroke="var(--color-text)" strokeOpacity="0.28" />
          <path d="M59 116H85M72 102V116" stroke="var(--color-text)" strokeOpacity="0.34" strokeLinecap="round" />
        </>
      ) : null}

      {slug === 'how-to-hire-a-developer' ? (
        <>
          <circle cx="54" cy="45" r="18" stroke="var(--color-accent)" strokeOpacity="0.48" />
          <circle cx="54" cy="40" r="6" stroke="var(--color-text)" strokeOpacity="0.38" />
          <path d="M42 55C44 48 64 48 66 55" stroke="var(--color-text)" strokeOpacity="0.38" strokeLinecap="round" />
          <rect x="76" y="25" width="42" height="70" rx="3" stroke="var(--color-text)" strokeOpacity="0.33" />
          <path d="M85 39L88 42L93 36M98 40H109M85 55L88 58L93 52M98 56H109M85 71L88 74L93 68M98 72H105" stroke="var(--color-accent)" strokeOpacity="0.46" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M54 64V82H76M54 82V108H98" stroke="var(--color-text)" strokeOpacity="0.24" strokeDasharray="2 4" strokeLinecap="round" />
          <circle cx="54" cy="109" r="4" stroke="var(--color-accent)" strokeOpacity="0.46" />
        </>
      ) : null}

      {slug === 'business-automation-guide' ? (
        <>
          <rect x="15" y="28" width="37" height="26" rx="3" stroke="var(--color-text)" strokeOpacity="0.34" />
          <rect x="92" y="28" width="37" height="26" rx="3" stroke="var(--color-text)" strokeOpacity="0.34" />
          <rect x="53" y="91" width="38" height="28" rx="3" stroke="var(--color-accent)" strokeOpacity="0.48" />
          <path d="M23 38H44M23 44H39M100 38H121M100 44H116M62 101H82M62 108H77" stroke="var(--color-text)" strokeOpacity="0.3" strokeLinecap="round" />
          <path d="M33 54V70C33 78 45 80 54 80M111 54V70C111 78 99 80 90 80M72 80V91" stroke="var(--color-text)" strokeOpacity="0.3" strokeDasharray="3 4" strokeLinecap="round" />
          <circle cx="72" cy="72" r="5" stroke="var(--color-accent)" strokeOpacity="0.56" />
          <path d="M68 72H76M72 68V76" stroke="var(--color-accent)" strokeOpacity="0.5" strokeLinecap="round" />
        </>
      ) : null}

      {slug === 'technical-seo' ? (
        <>
          <rect x="31" y="18" width="82" height="112" rx="4" stroke="var(--color-text)" strokeOpacity="0.32" />
          <path d="M31 34H113M42 26H43M49 26H50M56 26H57" stroke="var(--color-text)" strokeOpacity="0.36" strokeLinecap="round" />
          <path d="M45 49L48 52L53 46M60 50H96M45 68L48 71L53 65M60 69H91M45 87L48 90L53 84M60 88H98" stroke="var(--color-accent)" strokeOpacity="0.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M45 107H73M45 114H67" stroke="var(--color-text)" strokeOpacity="0.27" strokeLinecap="round" />
          <circle cx="100" cy="112" r="18" stroke="var(--color-text)" strokeOpacity="0.34" />
          <path d="M113 125L127 139" stroke="var(--color-accent)" strokeOpacity="0.4" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M94 112L98 116L106 107" stroke="var(--color-accent)" strokeOpacity="0.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : null}

      {slug === 'technical-seo-guide' ? (
        <>
          <path d="M72 45V57M72 57H35V70M72 57H108V70" stroke="var(--color-text)" strokeOpacity="0.2" strokeWidth="1" />
          <rect x="58" y="19" width="28" height="26" rx="2.5" stroke="var(--color-text)" strokeOpacity="0.3" strokeWidth="1" />
          <path d="M64 27H80M64 32H75" stroke="var(--color-text)" strokeOpacity="0.28" strokeWidth="1" strokeLinecap="round" />
          <rect x="23" y="70" width="24" height="23" rx="2.5" stroke="var(--color-text)" strokeOpacity="0.25" strokeWidth="1" />
          <path d="M28 77H42M28 82H38" stroke="var(--color-text)" strokeOpacity="0.22" strokeWidth="1" strokeLinecap="round" />
          <rect x="96" y="70" width="24" height="23" rx="2.5" stroke="var(--color-accent)" strokeOpacity="0.36" strokeWidth="1" />
          <path d="M101 77H115M101 82H111" stroke="var(--color-accent)" strokeOpacity="0.3" strokeWidth="1" strokeLinecap="round" />
          <path d="M35 94V107C35 113 48 117 62 117" stroke="var(--color-accent)" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="2 4" strokeLinecap="round" />
          <circle cx="35" cy="95" r="1.8" fill="var(--color-accent)" fillOpacity="0.55" />
          <circle cx="79" cy="117" r="16" stroke="var(--color-text)" strokeOpacity="0.36" strokeWidth="1" />
          <path d="M90.5 128.5L104 142" stroke="var(--color-accent)" strokeOpacity="0.42" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="79" cy="117" r="4" stroke="var(--color-accent)" strokeOpacity="0.5" strokeWidth="1" />
        </>
      ) : null}

      {slug === 'website-speed' ? (
        <>
          <rect x="18" y="20" width="108" height="79" rx="4" stroke="var(--color-text)" strokeOpacity="0.32" />
          <path d="M18 35H126M29 27H30M36 27H37M43 27H44" stroke="var(--color-text)" strokeOpacity="0.36" strokeLinecap="round" />
          <path d="M31 82H43L51 68L60 85L71 55L80 77L89 66L98 81H113" stroke="var(--color-accent)" strokeOpacity="0.48" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M31 51H48M31 58H41M31 91H113" stroke="var(--color-text)" strokeOpacity="0.25" strokeLinecap="round" />
          <circle cx="71" cy="55" r="2.5" fill="var(--color-accent)" fillOpacity="0.5" />
          <path d="M54 121A19 19 0 0 1 90 121" stroke="var(--color-text)" strokeOpacity="0.34" strokeLinecap="round" />
          <path d="M72 120L84 110" stroke="var(--color-accent)" strokeOpacity="0.48" strokeLinecap="round" />
          <circle cx="72" cy="121" r="3" stroke="var(--color-accent)" strokeOpacity="0.44" />
          <path d="M45 133H99" stroke="var(--color-text)" strokeOpacity="0.25" strokeLinecap="round" />
        </>
      ) : null}

      {slug === 'core-web-vitals-guide' ? (
        <>
          <rect x="18" y="24" width="108" height="82" rx="4" stroke="var(--color-text)" strokeOpacity="0.34" />
          <path d="M18 39H126M29 31H30M36 31H37M43 31H44" stroke="var(--color-text)" strokeOpacity="0.38" strokeLinecap="round" />
          <path d="M31 84H46L54 70L64 91L74 56L83 82L92 72L100 84H114" stroke="var(--color-accent)" strokeOpacity="0.58" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M31 94H113M31 57H45M31 64H39" stroke="var(--color-text)" strokeOpacity="0.25" strokeLinecap="round" />
          <circle cx="74" cy="56" r="3" fill="var(--color-accent)" fillOpacity="0.55" />
          <path d="M72 119H104M88 106V119" stroke="var(--color-text)" strokeOpacity="0.32" strokeLinecap="round" />
          <circle cx="112" cy="119" r="5" stroke="var(--color-accent)" strokeOpacity="0.46" />
        </>
      ) : null}
    </svg>
  )
}
