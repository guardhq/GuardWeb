'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { DiscordIcon } from '@/components/icons/discord';
import { Button, Buttons, Embed, Line, Mention, Message, Window } from '@/components/home/discord';
import { TileBackdrop } from '@/components/home/tile-backdrop';
import { EASE, MaskLines } from '@/components/motion/reveal';

export function Hero({ invite }: { invite: string | null }) {
  const reduce = useReducedMotion();

  const appear = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE },
  });

  return (
    <section
      className="relative isolate overflow-hidden text-white"
    >
      <TileBackdrop />
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-fd-background" />

      <div className="relative mx-auto flex max-w-6xl flex-col px-5 pt-28 sm:px-8 sm:pt-36">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div className="text-center lg:text-left">
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 160, damping: 16, delay: 0.1 }}
              className="mx-auto mb-7 w-fit lg:hidden"
            >
              <Image src="/brand/logo.svg" alt="Guard" width={80} height={80} priority className="size-20 rounded-[24%] shadow-2xl shadow-black/30 ring-1 ring-white/30" />
            </motion.div>

            <h1 className="display text-[3.1rem] leading-[0.98] sm:text-7xl lg:text-[4.4rem] xl:text-[5.4rem]">
              <MaskLines delay={0.2} lines={['Protection that', <span key="sleeps">never <span className="text-shield">sleeps.</span></span>]} />
            </h1>

            <motion.p {...appear(0.55)} className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl lg:mx-0">
              Guard catches hacked accounts on their first message, shuts the door on raids, and undoes a nuke in one
              click. Everything is set up from one panel inside Discord.
            </motion.p>

            <motion.div {...appear(0.7)} className="mt-10 flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              {invite ? (
                <a href={invite} className="key key-white w-full sm:w-auto"><DiscordIcon className="size-5" /> Add to Discord</a>
              ) : (
                <Link href="/guide/getting-started/add-guard" className="key key-white w-full sm:w-auto"><DiscordIcon className="size-5" /> Get started</Link>
              )}
              <Link href="/guide" className="key key-glass group w-full sm:w-auto">
                Read the guide <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            <motion.p {...appear(0.85)} className="mt-6 text-sm text-white/65">
              Then run <code className="rounded-md bg-white/15 px-1.5 py-0.5 font-mono text-[13px] text-white">/settings</code> and press Quick Setup.
            </motion.p>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.7, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <span aria-hidden className="absolute inset-[-12%] rounded-full bg-white/25 blur-3xl" />
            <Image src="/brand/logo.svg" alt="Guard" width={340} height={340} priority className="relative size-[300px] animate-float rounded-[24%] shadow-2xl shadow-black/40 ring-1 ring-white/30 xl:size-[340px]" />
          </motion.div>
        </div>

        <Preview />
      </div>
    </section>
  );
}

/** A raid alert as your mods would see it, peeking up from the bottom of the hero. Hidden on phones */
function Preview() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 60, rotateX: 18 }}
      animate={{ opacity: 1, y: 0, rotateX: 8 }}
      transition={{ duration: 1.1, delay: 0.7, ease: EASE }}
      style={{ transformPerspective: 1400 }}
      className="relative mx-auto mt-16 hidden w-full max-w-3xl text-left md:block lg:mt-20 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
    >
      <Window title="mod-logs" topic="Guard posts what it catches here">
        <div className="py-2">
          <Message time="Today at 21:41" above={<p className="mb-1 pl-[52px] text-[12.5px] text-dc-muted"><Mention>@Moderators</Mention></p>}>
            <Embed color="#fe6649" title="Anti-Raid · Raid Mode On">
              <Line emoji="RaidRed" label="Trigger">14 new accounts joined within a minute</Line>
              <Line emoji="Pause" label="Invites">Paused until the raid ends</Line>
              <Line emoji="LeaveRed" label="New joiners">Kicked with a DM, banned if they come back</Line>
              <Line emoji="Hourglass" label="Ends">10 minutes after the last join</Line>
            </Embed>
            <Buttons>
              <Button emoji="CheckGreen" style="danger">End Raid</Button>
              <Button emoji="Ban" style="danger">Ban Raiders</Button>
              <Button emoji="LeaveRed">Kick Raiders</Button>
              <Button emoji="LockRed">Lock Channels</Button>
            </Buttons>
          </Message>
        </div>
      </Window>
    </motion.div>
  );
}
