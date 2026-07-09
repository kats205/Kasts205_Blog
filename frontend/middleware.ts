import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const lowerPath = pathname.toLowerCase();

  const isAdminRoute = lowerPath === '/admin' || lowerPath.startsWith('/admin/');
  const isApiRoute = lowerPath === '/api' || lowerPath.startsWith('/api/');

  // Protect Admin routes (except public /admin/login)
  if (isAdminRoute && !lowerPath.startsWith('/admin/login')) {
    const tokenCookie = req.cookies.get('token');
    if (!tokenCookie) {
      const loginUrl = new URL('/admin/login', req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Allow admin and API routes to skip internationalization locale prefixing
  if (isAdminRoute || isApiRoute) {
    return NextResponse.next();
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'
  ]
};
