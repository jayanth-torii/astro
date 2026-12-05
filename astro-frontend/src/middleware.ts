import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;

  // Paths that require authentication to access "features"
  const protectedPaths = [
    '/tools',
    '/astrologers',
    '/wallet',
    '/karma-points',
    '/live-sessions',
    '/chat',
    '/checkout',
    '/profile',
  ];

  const isProtectedPath = protectedPaths.some((path) =>
    request.nextUrl.pathname.startsWith(path)
  );

  if (isProtectedPath && !token) {
    const loginUrl = new URL('/login', request.url);
    // Pass the original URL so we can redirect them back after they log in
    loginUrl.searchParams.set('redirect', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Prevent logged-in users from accessing login/register pages
  const isAuthPage = request.nextUrl.pathname.startsWith('/login') || request.nextUrl.pathname.startsWith('/register');
  if (isAuthPage && token) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Crawler files (sitemap, robots, manifest, Google verification) never go through auth.
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|manifest.webmanifest|google[0-9a-f]+\\.html|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4|ico|jfif)$).*)',
  ],
};
