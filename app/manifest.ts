import type { MetadataRoute } from 'next';
import { profile } from '@/data/content';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — ${profile.title}`,
    short_name: profile.name,
    description: profile.bio,
    start_url: '/',
    display: 'standalone',
    background_color: '#040714',
    theme_color: '#22D3EE',
    icons: [
      {
        src: '/icon',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
