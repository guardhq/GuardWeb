import { links } from '@/lib/shared';

/** guard's-site/support: a short link to the support server. Falls back to Troubleshooting */
export function GET(request: Request) {
  return Response.redirect(links.support ?? new URL('/guide/getting-started/troubleshooting', request.url).toString(), 307);
}
