import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

const LAST_MODIFIED = new Date('2026-12-21T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
