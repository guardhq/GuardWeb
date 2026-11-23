import { guardOgImage, OG_SIZE } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Guard Terms of Service';

export default function Image() {
  return guardOgImage({
    kicker: 'Legal',
    title: 'Terms of Service',
    description: 'The rules for adding Guard to a Discord server and using this website.',
  });
}
