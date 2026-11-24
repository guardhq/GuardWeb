import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Guard';
export const appDescription = 'Guard is a Discord moderation bot that catches hacked accounts on their first message, stops raids, undoes nukes and verifies new members. AutoMod, logs and cases, all set up from one /settings panel.';
export const appTagline = 'Protection that never sleeps';
export const docsRoute = '/guide';
export const docsImageRoute = '/og/guide';
export const docsContentRoute = '/llms.mdx/guide';

/**
 * Public links. Set them in `.env.local` (see `.env.example`); links that aren't set are hidden
 */
const clientId = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID;

export const links = {
  /** Defaults to Administrator (8), what anti-nuke needs. Server owners can untick it on Discord's invite screen */
  invite: clientId
    ? `https://discord.com/oauth2/authorize?client_id=${clientId}&permissions=${process.env.NEXT_PUBLIC_INVITE_PERMISSIONS || 8}&integration_type=0&scope=bot+applications.commands`
    : null,
  support: process.env.NEXT_PUBLIC_SUPPORT_URL || null,
};

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://guard.aniket.zip';

const getContentUrl = createGetUrl(docsContentRoute);

export function getPageMarkdownUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'content.md'];

  return { segments, url: getContentUrl(segments, page.locale) };
}

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
