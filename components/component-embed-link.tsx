import { componentEmbedUrl } from '@/lib/component-embed';

export function ComponentEmbedLink({ path }: { path: string }) {
  return <link rel="discord:component-embed" type="application/json" href={componentEmbedUrl(path)} />;
}
