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

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getDomainBaseUrl();
  const now = new Date();

  return [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];
}
