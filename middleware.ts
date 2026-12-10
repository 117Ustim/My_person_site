import { NextRequest, NextResponse } from 'next/server'
import { isPortfolioCaseSlug } from './lib/portfolio-case-content'

const portfolioPaths = new Map<string, string>([
  ['/portfolio', ''],
  ['/portfolio/', ''],
  ['/ru/portfolio', '/ru'],
  ['/ru/portfolio/', '/ru'],
  ['/en/portfolio', '/en'],
  ['/en/portfolio/', '/en'],
])

export function middleware(request: NextRequest) {
  const localePrefix = portfolioPaths.get(request.nextUrl.pathname)
  const project = request.nextUrl.searchParams.get('project')

  if (localePrefix === undefined || !project || !isPortfolioCaseSlug(project)) {
    return NextResponse.next()
  }

  const target = request.nextUrl.clone()
  target.pathname = `${localePrefix}/portfolio/${project}`
  target.searchParams.delete('category')
  target.searchParams.delete('project')

  return NextResponse.redirect(target, 308)
}

export const config = {
  matcher: [
    '/portfolio',
    '/portfolio/',
    '/ru/portfolio',
    '/ru/portfolio/',
    '/en/portfolio',
    '/en/portfolio/',
  ],
}
