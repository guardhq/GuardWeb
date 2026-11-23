import { guardOgImage, OG_SIZE } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Guard Privacy Policy';

export default function Image() {
  return guardOgImage({
    kicker: 'Legal',
    title: 'Privacy Policy',
    description: 'What Guard stores about your server and members, and how to have it removed.',
  });
}
