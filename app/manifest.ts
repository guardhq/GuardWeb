import type { MetadataRoute } from 'next';
import { appDescription, appName } from '@/lib/shared';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${appName}: moderation for Discord`,
    short_name: appName,
    description: appDescription,
    start_url: '/',
    display: 'standalone',
    background_color: '#101016',
    theme_color: '#3c45d1',
    icons: [{ src: '/brand/logo-tile.png', sizes: '512x512', type: 'image/png' }],
  };
}
