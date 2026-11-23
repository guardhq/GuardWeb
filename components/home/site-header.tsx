'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { DiscordIcon } from '@/components/icons/discord';
import { ScrollLink } from '@/components/motion/scroll-link';

const NAV: { label: string; href?: string; scrollTo?: string }[] = [
  { label: 'Features', scrollTo: 'features' },
  { label: 'Guide', href: '/guide' },
  { label: 'Commands', href: '/guide/commands' },
  { label: 'FAQ', scrollTo: 'faq' },
];

/**
 * A full-width bar: clear over the hero, then a blurred night strip that shrinks a little
 */
export function SiteHeader({ invite, support }: { invite: string | null; support: string | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const solid = scrolled || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const cta = invite
    ? { href: invite, label: 'Add to Discord', external: true }
    : { href: '/guide/getting-started/add-guard', label: 'Get started', external: false };
  const isCurrent = (href?: string) => !!href && (pathname === href || (href !== '/guide' && pathname.startsWith(`${href}/`)));

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'border-b border-white/10 bg-night/85 backdrop-blur-xl' : 'border-b border-transparent'}`}>
      <nav aria-label="Primary" className={`relative mx-auto flex max-w-6xl items-center gap-3 px-5 transition-[height] duration-300 sm:px-8 ${solid ? 'h-16' : 'h-[76px]'}`}>
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Guard home">
          <Image src="/brand/logo.svg" alt="" width={34} height={34} className="size-[34px] rounded-[24%] transition-transform duration-500 group-hover:scale-110" priority />
          <span className="font-display text-xl font-bold tracking-tight text-white">Guard</span>
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex">
          {NAV.map((item) => {
            const current = isCurrent(item.href);
            const classes = `group relative py-2 text-[0.95rem] font-medium transition-colors hover:text-white ${current ? 'text-white' : 'text-white/70'}`;
            const bar = (
              <span aria-hidden className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-center rounded-full bg-shield transition-transform duration-300 ${current ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
            );
            return (
              <li key={item.label}>
                {item.scrollTo ? (
                  <ScrollLink to={item.scrollTo} className={classes}>{item.label}{bar}</ScrollLink>
                ) : (
                  <Link href={item.href!} aria-current={current ? 'page' : undefined} className={classes}>{item.label}{bar}</Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-2.5">
          {support && (
            <a href={support} aria-label="Support server" title="Support server" className="hidden size-10 place-items-center rounded-full text-white/75 ring-1 ring-white/15 transition-colors hover:bg-white/10 hover:text-white sm:grid">
              <DiscordIcon className="size-[18px]" />
            </a>
          )}
          {cta.external ? (
            <a href={cta.href} className="key key-white key-sm hidden sm:inline-flex">{cta.label}</a>
          ) : (
            <Link href={cta.href} className="key key-white key-sm hidden sm:inline-flex">{cta.label}</Link>
          )}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid size-10 place-items-center rounded-full text-white ring-1 ring-white/20 transition-colors hover:bg-white/10 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>


      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <div className="mx-auto max-w-6xl px-5 pb-6 pt-2 sm:px-8">
              <ul>
                {NAV.map((item, index) => {
                  const classes = 'flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-semibold text-white/85 transition-colors hover:text-white';
                  const content = <>{item.label}<ArrowUpRight className="size-5 text-white/40" /></>;
                  return (
                    <motion.li key={item.label} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + index * 0.04 }}>
                      {item.scrollTo ? (
                        <ScrollLink to={item.scrollTo} onNavigate={() => setOpen(false)} className={classes}>{content}</ScrollLink>
                      ) : (
                        <Link href={item.href!} onClick={() => setOpen(false)} className={classes}>{content}</Link>
                      )}
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                {cta.external ? <a href={cta.href} className="key key-white flex-1">{cta.label}</a> : <Link href={cta.href} className="key key-white flex-1">{cta.label}</Link>}
                {support && <a href={support} className="key key-glass flex-1"><DiscordIcon className="size-4" /> Support server</a>}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
