import { NextResponse, type NextRequest } from 'next/server';
import { DEMO_ORIGIN } from '@/lib/site';

/**
 * Two jobs:
 *
 * 1. syndicate.bybo.in serves the BYBO Syndicate page at its root. Its own
 *    assets and API pass through; any other path goes to the same path on
 *    bybo.in, so the agency site is never shown under the syndicate host.
 *
 * 2. Client demos live on the demos site, never on bybo.in. A visit to
 *    bybo.in/demo/... goes to the same page on DEMO_ORIGIN. The demos site
 *    serves its own static demos and fetches any other from here, marking the
 *    request with ?_via=bybo-demos, which is let through.
 */
export function proxy(req: NextRequest) {
  const { hostname, pathname, search, searchParams } = req.nextUrl;

  const host = (req.headers.get('x-forwarded-host') ?? req.headers.get('host') ?? hostname).toLowerCase();
  if (host.startsWith('syndicate.')) {
    if (pathname === '/') return NextResponse.rewrite(new URL('/syndicate' + search, req.url));
    if (pathname === '/syndicate') return NextResponse.redirect(new URL('/' + search, req.url), 308);
    if (pathname.startsWith('/api/syndicate') || pathname.includes('.')) return NextResponse.next();
    return NextResponse.redirect(new URL(pathname + search, 'https://bybo.in'), 308);
  }

  if (pathname !== '/demo' && !pathname.startsWith('/demo/')) return NextResponse.next();
  const local = hostname === 'localhost' || hostname === '127.0.0.1';
  const viaDemos = searchParams.get('_via') === 'bybo-demos' || (req.headers.get('x-forwarded-host') ?? '').includes('bybo-demos');
  if (local || viaDemos) return NextResponse.next();
  return NextResponse.redirect(new URL(pathname + search, DEMO_ORIGIN), 308);
}

export const config = { matcher: ['/((?!_next/|favicon.ico|robots.txt|sitemap.xml).*)'] };
