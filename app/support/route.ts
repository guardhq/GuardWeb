import { links } from '@/lib/shared';

export function GET(request: Request) {
  return Response.redirect(links.support ?? new URL('/guide/getting-started/troubleshooting', request.url).toString(), 307);
}
