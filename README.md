# Guard website

Guard's landing page, guide, and privacy and terms pages. Next.js 16, Fumadocs, Tailwind 4 and Motion. Dark only.

```bash
pnpm install
cp .env.example .env.local    # the site URL, invite, support and GitHub links
pnpm dev                      # http://localhost:3000
pnpm build                    # production build, also checks types
```

Set `NEXT_PUBLIC_SITE_URL` in production. Link previews, the sitemap and canonical links are built from it.

## Where things are

| Path | |
| --- | --- |
| `app/(home)/page.tsx` | The landing page. Its hero is `components/home/hero.tsx` |
| `app/(home)/privacy`, `app/(home)/terms` | The policy pages. Give their URLs to the Developer Portal |
| `app/guide` | The guide, written in MDX in `content/docs/` |
| `components/home/` | Header, footer, FAQ and the Discord message mock-ups (`discord.tsx`) |
| `components/motion/` | Reveal on scroll and smooth scrolling to a section |
| `public/brand/` | The logo, the emoji SVGs and the guide's diagrams |
| `public/media/` | The App Directory images, used for link previews |

## The guide

- Each page is an `.mdx` file in `content/docs/`, ordered by the `meta.json` in its folder.
- The pages in `content/docs/commands/` are generated. When the bot's commands change, update `data/commands.json`
  and run `pnpm generate:commands`.
- Write in plain English: short sentences, no semicolons.

## Links and previews

- `/invite` and `/support` redirect to the bot invite and the support server. Sharing `/invite` in Discord shows
  Guard's app card.
- Every page has Open Graph tags and a preview image (`lib/og.tsx`), plus a Discord Component Embed: a Components V2
  card Discord shows when the link is posted (`lib/component-embed.ts`, served at `/embed?path=`). Check them with
  Discord's Embed Debugger after deploying. Discord caches previews for about 30 minutes, so add `?v=2` to see changes.
