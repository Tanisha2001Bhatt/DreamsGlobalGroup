import { NextRequest, NextResponse } from 'next/server';

const HR_HOSTS = new Set(['dreamsglobalhr.com', 'www.dreamsglobalhr.com']);
const RECRUITMENT_HOSTS = new Set([
  'dreamsglobalrecruitment.com',
  'www.dreamsglobalrecruitment.com',
]);

export function middleware(req: NextRequest) {
  const host = (req.headers.get('host') || '').split(':')[0].toLowerCase();
  const { pathname } = req.nextUrl;

  if (HR_HOSTS.has(host)) {
    if (pathname === '/') {
      return NextResponse.rewrite(new URL('/hr-consultancy', req.url));
    }
    if (pathname === '/privacy-policy') {
      return NextResponse.rewrite(
        new URL('/hr-consultancy/privacy-policy', req.url)
      );
    }
  }

  if (RECRUITMENT_HOSTS.has(host)) {
    if (pathname === '/') {
      return NextResponse.rewrite(new URL('/recruitment-agency', req.url));
    }
    if (pathname === '/privacy-policy') {
      return NextResponse.rewrite(
        new URL('/recruitment-agency/privacy-policy', req.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/privacy-policy'],
};
