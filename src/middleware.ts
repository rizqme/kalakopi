import createMiddleware from 'next-intl/middleware';
import { NextRequest } from 'next/server';

export default function middleware(request: NextRequest) {
  // Check if locale cookie exists, default to 'de' (German)
  const localeCookie = request.cookies.get('locale');
  const defaultLocale = localeCookie?.value || 'de';
  
  const handleI18nRouting = createMiddleware({
    locales: ['en', 'de'],
    defaultLocale,
    localePrefix: 'as-needed',
    localeDetection: false // Disable automatic locale detection
  });
  
  return handleI18nRouting(request);
}

export const config = {
  matcher: [
    '/',
    '/(de|en)/:path*',
    '/((?!_next|_vercel|.*\\..*).*)'
  ]
};