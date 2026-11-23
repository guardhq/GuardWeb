import type { BaseLayoutProps, LinkItemType } from 'fumadocs-ui/layouts/shared';
import { BookOpen, SquareTerminal } from 'lucide-react';
import Image from 'next/image';
import { DiscordIcon } from '@/components/icons/discord';
import { ScrollLink } from '@/components/motion/scroll-link';
import { appName, links } from './shared';

const navLink = 'px-2.5 py-1.5 text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground';

export function baseOptions(): BaseLayoutProps {
  const items: LinkItemType[] = [
    { type: 'custom', on: 'nav', children: <ScrollLink to="features" className={navLink}>Features</ScrollLink> },
    { text: 'Guide', url: '/guide', active: 'nested-url', icon: <BookOpen /> },
    { text: 'Commands', url: '/guide/commands', active: 'nested-url', icon: <SquareTerminal /> },
    { type: 'custom', on: 'nav', children: <ScrollLink to="faq" className={navLink}>FAQ</ScrollLink> },
  ];
  if (links.support) items.push({ type: 'icon', url: links.support, label: 'Support server', text: 'Support', icon: <DiscordIcon className="size-4" />, external: true });
  items.push({
    type: 'custom',
    on: 'nav',
    secondary: true,
    children: links.invite
      ? <a href={links.invite} className="key key-sm ms-1">Add to Discord</a>
      : <a href="/guide/getting-started/add-guard" className="key key-sm ms-1">Get started</a>,
  });

  return {
    nav: {
      title: (
        <>
          <Image src="/brand/logo.svg" alt="" width={28} height={28} className="size-7 rounded-[24%]" />
          <span className="font-display text-lg font-bold tracking-tight">{appName}</span>
        </>
      ),
    },
    themeSwitch: { enabled: false },
    links: items,
  };
}
