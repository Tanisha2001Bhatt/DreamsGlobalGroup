import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';

export const dynamic = 'force-dynamic';

function getDomainBaseUrl(): string {
  const host = (headers().get('host') || '').split(':')[0].toLowerCase();
  if (host === 'dreamsglobalhr.com' || host === 'www.dreamsglobalhr.com') {
    return 'https://dreamsglobalhr.com';
  }
  if (
    host === 'dreamsglobalrecruitment.com' ||
    host === 'www.dreamsglobalrecruitment.com'
  ) {
    return 'https://dreamsglobalrecruitment.com';
  }
  return 'https://dreamsglobalgroup.com';
}

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getDomainBaseUrl();

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
