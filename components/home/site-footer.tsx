/* eslint-disable @next/next/no-img-element -- a 20px GitHub avatar from another host */
import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { DiscordIcon } from '@/components/icons/discord';
import { ScrollLink } from '@/components/motion/scroll-link';
import { links } from '@/lib/shared';

type Item = { label: string; href: string; external?: boolean; scrollTo?: string };

const GROUPS: { title: string; links: Item[] }[] = [
  {
    title: 'Guard',
    links: [
      ...(links.invite ? [{ label: 'Add to Discord', href: links.invite, external: true }] : []),
      { label: 'Features', href: '/', scrollTo: 'features' },
      { label: 'FAQ', href: '/', scrollTo: 'faq' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Guide', href: '/guide' },
      { label: 'Commands', href: '/guide/commands' },
      { label: 'Troubleshooting', href: '/guide/getting-started/troubleshooting' },
      ...(links.support ? [{ label: 'Support', href: links.support, external: true }] : []),
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Privacy Policy', href: '/privacy' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-x-clip border-t border-white/[0.08] bg-night">
      <div aria-hidden className="pointer-events-none absolute -top-px left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-tile-2 to-transparent" />

      <div className="mx-auto w-full max-w-6xl px-5 pb-10 pt-16 sm:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="group inline-flex items-center gap-3" aria-label="Guard home">
              <Image src="/brand/logo.svg" alt="" width={40} height={40} className="size-10 rounded-[24%] transition-transform duration-500 group-hover:-rotate-12" />
              <span className="font-display text-2xl font-bold tracking-tight text-white">Guard</span>
            </Link>
            <p className="mt-4 leading-relaxed text-white/55">
              Moderation for Discord that catches hacked accounts, raids and nukes before your members see them.
            </p>
            {links.support && (
              <a href={links.support} className="key key-glass key-sm mt-6">
                <DiscordIcon className="size-4" /> Join the support server
              </a>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-16">
            {GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/85">{group.title}</h3>
                <ul className="space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      {link.scrollTo ? (
                        <ScrollLink to={link.scrollTo} className="text-white/55 transition-colors hover:text-shield">{link.label}</ScrollLink>
                      ) : link.external ? (
                        <a href={link.href} className="text-white/55 transition-colors hover:text-shield">{link.label}</a>
                      ) : (
                        <Link href={link.href} className="text-white/55 transition-colors hover:text-shield">{link.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="my-10 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <div className="flex flex-col items-center justify-between gap-4 text-sm text-white/45 sm:flex-row">
          <span className="flex flex-col items-center gap-1 sm:items-start">
            <span>© {new Date().getFullYear()} Guard. Not affiliated with Discord.</span>
            <span className="flex items-center gap-1.5">
              A project by
              <a href="https://thedevs.in" target="_blank" rel="noreferrer" className="font-medium text-white/75 transition-colors hover:text-shield">TheDevs</a>
            </span>
          </span>
          <span className="flex items-center gap-1.5">
            Made with <Heart className="size-4 fill-g-red text-g-red" /> by
            <a href="https://github.com/aniket091" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 font-medium text-white/75 transition-colors hover:text-shield">
              <img src="https://github.com/aniket091.png?size=48" alt="" width={20} height={20} className="size-5 rounded-full bg-white/10" />
              Aniket
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
