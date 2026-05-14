import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

const routes = ['/'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 1
  }));
}
