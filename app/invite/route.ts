import { links } from '@/lib/shared';

/** guard's-site/invite: a short link to the bot invite, which Discord shows as Guard's app card. Falls back to the setup guide */
export function GET(request: Request) {
  return Response.redirect(links.invite ?? new URL('/guide/getting-started/add-guard', request.url).toString(), 307);
}
