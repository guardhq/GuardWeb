import { links } from '@/lib/shared';

export function GET(request: Request) {
  return Response.redirect(links.invite ?? new URL('/guide/getting-started/add-guard', request.url).toString(), 307);
}
