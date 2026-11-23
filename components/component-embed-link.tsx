import { componentEmbedUrl } from '@/lib/component-embed';

/** React moves this <link> into <head>, where Discord looks for a page's Component Embed */
export function ComponentEmbedLink({ path }: { path: string }) {
  return <link rel="discord:component-embed" type="application/json" href={componentEmbedUrl(path)} />;
}
