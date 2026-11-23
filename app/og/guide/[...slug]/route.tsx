import { source } from '@/lib/source';
import { notFound } from 'next/navigation';
import { guardOgImage } from '@/lib/og';
import { getPageImageUrl } from '@/lib/shared';

export const revalidate = false;

export async function GET(_req: Request, { params }: RouteContext<'/og/guide/[...slug]'>) {
  const { slug } = await params;
  const page = source.getPage(slug.slice(0, -1));
  if (!page) notFound();

  // The section the page sits in, like "Guide · Protection"
  const section = page.slugs.length > 1 ? page.slugs[0].replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : null;
  return guardOgImage({ kicker: section ? `Guide · ${section}` : 'Guide', title: page.data.title, description: page.data.description });
}

export function generateStaticParams() {
  return source.getPages().map((page) => ({
    lang: page.locale,
    slug: getPageImageUrl(page).segments,
  }));
}
