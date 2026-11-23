import { componentEmbed } from '@/lib/component-embed';

/** The Component Embed JSON for one page, linked from that page's <head> (see lib/component-embed.ts) */
export function GET(request: Request) {
  const path = new URL(request.url).searchParams.get('path') ?? '/';
  const embed = componentEmbed(path);
  if (!embed) return Response.json({ error: 'No card for that page' }, { status: 404 });
  return Response.json(embed, { headers: { 'Cache-Control': 'public, max-age=3600' } });
}
