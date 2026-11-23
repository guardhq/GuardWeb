'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: 'What does Guard do?',
    a: <>Guard is a moderation bot. It stops scams, hacked accounts, raids and rogue admins with AutoMod, a honeypot, anti-raid, anti-nuke and verification, and gives your staff cases, reports, appeals and audit logs. All of it is set up from one <code>/settings</code> panel inside Discord.</>,
  },
  {
    q: 'How do I set it up?',
    a: <>Add Guard, move its role to the top of your role list, then run <code>/settings</code> and press <b>Quick Setup</b>. It turns on the core protection with one log channel. The <Link href="/guide/getting-started/add-guard">setup guide</Link> has the steps.</>,
  },
  {
    q: 'What permissions does Guard need?',
    a: <>Administrator is the simplest, and what anti-nuke needs. If you prefer, give individual permissions: the <Link href="/guide/getting-started/permissions">permissions page</Link> says what each one is for. Either way, Guard can only act on members below its highest role.</>,
  },
  {
    q: 'Will it punish people by mistake?',
    a: <>AutoMod works in steps, so a first slip gets a warning, not a ban. <code>/automod test</code> shows what a message would do without doing it, honeypot logs have a <b>Wrong Catch</b> button, and bots, admins and bypass roles are never caught by the honeypot.</>,
  },
  {
    q: 'Can I undo what a rogue admin did?',
    a: <>Yes. Anti-nuke strips the roles of an account that deletes or bans too fast, and <b>Restore</b> rebuilds the channels and roles from a snapshot and unbans who they banned. Only the server owner can change its settings. See <Link href="/guide/protection/anti-nuke">Anti-Nuke</Link>.</>,
  },
  {
    q: 'Does it work with Discord’s own AutoMod?',
    a: <>Yes. Guard’s steps and actions can run when one of your native AutoMod rules triggers, and Blocked Words can be copied into Discord’s AutoMod so they never show up at all.</>,
  },
  {
    q: 'What does Guard store about my members?',
    a: <>Settings, moderation cases and a few protection records. Recent messages are kept in memory for an hour and never written to the database. The <Link href="/privacy">Privacy Policy</Link> lists everything.</>,
  },
  {
    q: 'Where do I get help?',
    a: <>Start with <Link href="/guide/getting-started/troubleshooting">Troubleshooting</Link>, then ask in Guard’s support server, linked in the footer.</>,
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="divide-y divide-fd-border rounded-3xl border border-fd-border bg-fd-card/60 backdrop-blur">
      {FAQ.map((item, index) => {
        const active = open === index;
        return (
          <li key={item.q}>
            <button
              type="button"
              aria-expanded={active}
              aria-controls={`faq-${index}`}
              onClick={() => setOpen(active ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-white/[0.03] sm:px-7"
            >
              <span className="font-display text-[17px] font-semibold sm:text-lg">{item.q}</span>
              <motion.span animate={{ rotate: active ? 45 : 0 }} transition={{ duration: 0.25 }} className="grid size-8 shrink-0 place-items-center rounded-full bg-white/[0.08] text-fd-primary">
                <Plus className="size-4" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {active && (
                <motion.div
                  id={`faq-${index}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="faq-answer px-5 pb-6 text-[15px] leading-relaxed text-fd-muted-foreground sm:px-7">{item.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
