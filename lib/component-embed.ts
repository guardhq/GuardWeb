import { source } from '@/lib/source';
import { appName, links, siteUrl } from '@/lib/shared';

/**
 * Discord's Component Embeds: when a link to the site is posted in Discord, it shows this Components V2 card instead of
 * the plain preview (the Open Graph tags stay as the fallback). https://docs.discord.com/developers/link-previews/component-embeds
 * Limits: one top-level Container, link buttons only, at most 40 components and 3,000 bytes.
 */

const ACCENT = 0x3c45d1;
const url = (path: string) => new URL(path, siteUrl).toString();

type Component = Record<string, unknown>;

const text = (content: string): Component => ({ type: 10, content });
const separator = (spacing: 1 | 2 = 1): Component => ({ type: 14, spacing });
const linkButton = (label: string, href: string): Component => ({ type: 2, style: 5, label, url: href });
const logo = (): Component => ({ type: 11, media: { url: url('/brand/logo-tile.png') } });

/** The buttons every card ends with: add the bot, read the guide, get help */
function buttons(first?: Component): Component {
  const row = [
    ...(first ? [first] : []),
    linkButton('Add to Discord', url('/invite')),
    ...(first ? [] : [linkButton('Read the guide', url('/guide'))]),
    ...(links.support ? [linkButton('Support', url('/support'))] : []),
  ];
  return { type: 1, components: row };
}

function card(components: Component[]) {
  return { component: { type: 17, accent_color: ACCENT, components } };
}

/** The card for a page of the site, or null when the page has none */
export function componentEmbed(path: string) {
  if (path === '/') {
    return card([
      {
        type: 9,
        components: [
          text(`# [${appName}](${url('/')})\n**Protection that never sleeps.**\nA Discord moderation bot that catches hacked accounts on their first message, stops raids and undoes nukes.`),
        ],
        accessory: logo(),
      },
      {
        type: 12,
        items: [
          { media: { url: url('/media/guard-automod.png') }, description: 'AutoMod and the honeypot' },
          { media: { url: url('/media/guard-raids.png') }, description: 'Anti-raid and verification' },
          { media: { url: url('/media/guard-antinuke.png') }, description: 'Anti-nuke' },
          { media: { url: url('/media/guard-settings.png') }, description: 'The settings panel' },
        ],
      },
      text('AutoMod · Honeypot · Anti-Raid · Anti-Nuke · Verification · Cases · Audit logs'),
      separator(),
      buttons(),
    ]);
  }

  if (path === '/privacy' || path === '/terms') {
    const privacy = path === '/privacy';
    return card([
      {
        type: 9,
        components: [
          text(`-# ${appName} · Legal\n## [${privacy ? 'Privacy Policy' : 'Terms of Service'}](${url(path)})\n${privacy ? 'What Guard stores about your server and members, and how to have it removed.' : 'The rules for adding Guard to a Discord server and using this website.'}`),
        ],
        accessory: logo(),
      },
      separator(),
      buttons(linkButton(privacy ? 'Read the policy' : 'Read the terms', url(path))),
    ]);
  }

  const page = path.startsWith('/guide') ? source.getPage(path.split('/').filter(Boolean).slice(1)) : undefined;
  if (!page) return null;
  const section = page.slugs.length > 1 ? page.slugs[0].replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : null;
  return card([
    {
      type: 9,
      components: [
        text(`-# ${appName} Guide${section ? ` · ${section}` : ''}\n## [${page.data.title}](${url(page.url)})\n${page.data.description ?? ''}`),
      ],
      accessory: logo(),
    },
    separator(),
    buttons(linkButton('Open the guide', url(page.url))),
  ]);
}

/** Where Discord fetches a page's card from: an absolute URL on the site's own host */
export function componentEmbedUrl(path: string) {
  return `${url('/embed')}?path=${encodeURIComponent(path)}`;
}
