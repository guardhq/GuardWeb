import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Eye } from 'lucide-react';
import { ComponentEmbedLink } from '@/components/component-embed-link';
import { Faq } from '@/components/home/faq';
import { Hero } from '@/components/home/hero';
import { SiteFooter } from '@/components/home/site-footer';
import { Reveal, RevealItem, RevealList } from '@/components/motion/reveal';
import {
  Button,
  Buttons,
  CodeBlock,
  Container,
  Divider,
  Embed,
  Emoji,
  Line,
  Mention,
  Message,
  Select,
  Subtext,
  Window,
} from '@/components/home/discord';
import { appDescription, appName, links, siteUrl } from '@/lib/shared';

/** Guard's log colors (`logColors` in the bot) */
const RED = '#f26f6f';

/** One of Guard's emoji tiles, as an app-icon-like square */
function Tile({ name, size = 40, className = '' }: { name: string; size?: number; className?: string }) {
  return (
    <Image
      src={`/brand/emojis/${name}.svg`}
      alt=""
      width={size}
      height={size}
      className={`shrink-0 rounded-[22%] ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

/** Tells search engines what Guard is: a Discord app, and the site it lives on */
const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: appName,
      description: appDescription,
      url: siteUrl,
      image: `${siteUrl}/media/guard-overview.png`,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Discord',
      author: { '@type': 'Person', name: 'Aniket', url: 'https://github.com/aniket091' },
    },
    { '@type': 'WebSite', name: appName, url: siteUrl },
  ],
};

export default function HomePage() {
  return (
    <>
      <ComponentEmbedLink path="/" />
      <script
        type="application/ld+json"
        // "<" is escaped so the data can never close the script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, '\\u003c') }}
      />
      <main id="main" className="flex flex-1 flex-col overflow-x-clip">
        <Hero invite={links.invite} />
        <HoneypotStory />
        <Quarters />
        <AutoModLadder />
        <StaffTools />
        <SettingsPanel />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}

function FaqSection() {
  return (
    <section id="faq" className="relative isolate mx-auto w-full max-w-7xl scroll-mt-24 px-4 pb-24 pt-8 sm:px-6 sm:pb-32">
      <Glow className="left-1/4 top-20 size-[520px] bg-tile-1/10" />
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead
            kicker="FAQ"
            tile="Appeal"
            title="Questions, answered."
            lead="The short version of what people ask before they add Guard. The guide has the long one."
          />
          <Reveal delay={0.1}>
            <Link href="/guide" className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-fd-primary hover:underline">
              Read the guide <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
        <Reveal>
          <Faq />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------------------------------ */

/* ------------------------------------------------------------------------------------------------------------------ */

function SectionHead({ kicker, tile, title, lead, className = '' }: { kicker: string; tile: string; title: ReactNode; lead?: ReactNode; className?: string }) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <p className="flex items-center gap-2.5 font-mono text-[13px] tracking-wide text-fd-muted-foreground">
        <Tile name={tile} size={26} />
        {kicker}
      </p>
      <h2 className="display mt-5 text-4xl text-balance sm:text-[60px] sm:leading-[1]">{title}</h2>
      {lead && <p className="mt-5 text-lg leading-relaxed text-fd-muted-foreground">{lead}</p>}
    </Reveal>
  );
}

function Frame({ step, label, note, children, className = '' }: { step: number; label: string; note: string; children: ReactNode; className?: string }) {
  return (
    <Reveal className={`min-w-0 ${className}`}>
    <figure>
      <figcaption className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-display text-sm font-bold text-fd-primary">{step}</span>
        <span className="font-mono text-[13px] font-medium">{label}</span>
        <span className="text-sm text-fd-muted-foreground">{note}</span>
      </figcaption>
      {children}
    </figure>
    </Reveal>
  );
}


function Facts({ items, className = '' }: { items: { tile: string; text: ReactNode }[]; className?: string }) {
  return (
    <RevealList className={`grid gap-3 sm:grid-cols-2 ${className}`} stagger={0.06}>
      {items.map((fact) => (
        <RevealItem
          key={fact.tile}
          className="group flex gap-3.5 rounded-2xl border border-fd-border bg-fd-card/70 p-4 text-[15px] leading-snug text-fd-muted-foreground backdrop-blur transition-colors duration-300 hover:border-fd-primary/40 hover:bg-fd-accent/50"
        >
          <Tile name={fact.tile} size={36} className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
          <span className="pt-0.5">{fact.text}</span>
        </RevealItem>
      ))}
    </RevealList>
  );
}

/** A faint blob behind a section, so the dark page isn't one flat color. Keep these few and dim */
function Glow({ className }: { className: string }) {
  return <div aria-hidden className={`pointer-events-none absolute -z-10 rounded-full blur-[120px] ${className}`} />;
}

function Chip({ emoji, children, tone = 'default' }: { emoji: string; children: ReactNode; tone?: 'default' | 'red' | 'green' }) {
  const tones = { default: 'bg-white/[0.07] text-white/85', red: 'bg-g-red/15 text-[#ff9aa4]', green: 'bg-g-green/15 text-[#5df0bd]' };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[12px] font-medium ${tones[tone]}`}>
      <Emoji name={emoji} className="size-4" /> {children}
    </span>
  );
}

const SCAM = '@everyone free nitro for everyone who verifies in the next hour 🎁\nhttps://discord-gift.example/claim';

function HoneypotStory() {
  return (
    <section className="relative isolate mx-auto w-full max-w-7xl px-4 pb-10 pt-24 sm:px-6 sm:pt-32">
      <SectionHead
        kicker="The honeypot"
        tile="Honeypot"
        title="Most scam waves start with a stolen account."
        lead="The thief runs a script that posts the same link in every channel it can see. So Guard puts a channel at the top of the list that no real member would post in, and waits."
      />

      <div className="mt-14 grid items-start gap-x-6 gap-y-10 lg:grid-cols-12">
        <div className="grid min-w-0 gap-10 lg:col-span-7">
          <Frame step={1} label="#honeypot" note="The script posts here first.">
            <Window title="honeypot" topic="Do not post here. This is a trap for hacked accounts, and anyone who posts is removed.">
              <div className="flex">
                <aside className="hidden w-44 shrink-0 bg-dc-side px-2 pb-3 sm:block">
                  <p className="px-2 pb-2 pt-3 text-[13px] font-semibold text-white">Wumpus Hangout</p>
                  {['honeypot', 'welcome', 'rules', 'general', 'memes', 'art', 'music'].map((name) => (
                    <p
                      key={name}
                      className={`flex items-center gap-1.5 rounded-md px-2 py-[5px] text-[13.5px] ${name === 'honeypot' ? 'bg-white/[0.07] font-medium text-white' : 'text-dc-muted'}`}
                    >
                      {name === 'honeypot' ? <Emoji name="Honeypot" className="size-4" /> : <span className="w-4 text-center text-base leading-none">#</span>}
                      {name}
                    </p>
                  ))}
                </aside>
                <div className="min-w-0 flex-1 py-2">
                  <Message time="Yesterday at 09:12">
                    <Container accent={RED}>
                      <p className="flex items-center gap-2 font-display text-[19px] font-bold text-white">
                        <Emoji name="WarnOrange" /> Do not post here
                      </p>
                      <p>
                        This channel is a trap for hacked accounts. Anyone who posts here is <b className="text-white">removed</b> and
                        their recent messages are deleted.
                      </p>
                      <Subtext>Posted here by mistake? Your account may be hacked. Change your password and turn on 2FA.</Subtext>
                      <Buttons>
                        <Button disabled>128 accounts caught</Button>
                      </Buttons>
                    </Container>
                  </Message>
                  <Message author="nelly" color="#3ba55c" time="Today at 14:02" dimmed>
                    <p>
                      <Mention>@everyone</Mention> free nitro for everyone who verifies in the next hour 🎁
                    </p>
                    <p className="text-dc-link">https://discord-gift.example/claim</p>
                  </Message>
                  <div className="px-4 pb-3 pl-[68px]">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-g-red/15 px-2 py-1 text-[12px] font-medium text-[#ff8e99]">
                      <Emoji name="BinRed" className="size-4" /> Deleted here and in 5 other channels
                    </span>
                  </div>
                </div>
              </div>
            </Window>
          </Frame>

          <Facts className="mt-10" items={[
              { tile: 'Shield', text: 'Bots, admins, bypass roles and (if you like) staff are never caught.' },
              { tile: 'HackedRed', text: 'The same message with a link in several channels at once counts too.' },
              { tile: 'Softban', text: 'Soft-banned by default, so they can rejoin. Caught again within a day? Banned.' },
              { tile: 'Network', text: 'Share catches with the Guard Network, and other servers block the same scam.' },
          ]} />
        </div>

        <div className="grid min-w-0 gap-10 lg:col-span-5">
          <Frame step={2} label="#mod-logs" note="A four year old account. That’s what hacked looks like.">
            <Window title="mod-logs">
              <div className="py-2">
                <Message time="Today at 14:02">
                  <Embed color={RED} title="Honeypot · Hacked Account Caught">
                    <Line emoji="HackedRed" label="Member"><Mention>@nelly</Mention> · nelly</Line>
                    <Line emoji="Id" label="ID"><code className="rounded bg-dc-side px-1 font-mono text-[12px]">902117348656873472</code></Line>
                    <Line emoji="Calendar" label="Account Created">4 years ago</Line>
                    <Line emoji="JoinGreen" label="Joined">8 months ago</Line>
                    <Line emoji="Honeypot" label="Trigger">Posted in <Mention>#honeypot</Mention></Line>
                    <Line emoji="Shield" label="Action">Soft banned</Line>
                    <Line emoji="BinRed" label="Messages Deleted">6</Line>
                    <p className="pt-2 font-semibold text-white">Message</p>
                    <CodeBlock>{SCAM}</CodeBlock>
                  </Embed>
                  <Buttons>
                    <Button emoji="Member">Member ID</Button>
                    <Button emoji="RetractOrange">Wrong Catch</Button>
                  </Buttons>
                </Message>
              </div>
            </Window>
          </Frame>

          <Frame step={3} label="Their DMs" note="Steps to take their account back.">
            <Window>
              <div className="py-2">
                <Message time="Today at 14:02">
                  <Embed color={RED} title="You were removed from Wumpus Hangout">
                    <p>
                      Your account posted in a channel members are told never to use in <b className="text-white">Wumpus Hangout</b>, which
                      is what hacked accounts do.
                    </p>
                    <p className="pt-2">If that wasn&apos;t you, secure your account now:</p>
                    <ol className="list-decimal space-y-0.5 pl-5">
                      <li>Change your password, which logs out every device.</li>
                      <li>Turn on two factor authentication.</li>
                      <li>Remove apps and devices you don&apos;t know in <b className="text-white">Settings</b>.</li>
                    </ol>
                    <p className="pt-2">Once it&apos;s safe, you can rejoin with the button below.</p>
                  </Embed>
                  <Buttons>
                    <Button emoji="JoinGreen">
                      Rejoin <ArrowUpRight className="size-3.5 opacity-70" />
                    </Button>
                  </Buttons>
                </Message>
              </div>
            </Window>
          </Frame>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------------------------------ */

const QUARTERS = [
  {
    glow: 'from-g-red/25',
    tile: 'ScamRed',
    name: 'Scam links',
    title: 'Stops scams before anyone clicks.',
    points: [
      'Checks every link against phishing lists, refreshed every hour.',
      'Follows 30+ link shorteners to where they really go, and unmasks disguised links.',
      'Blocks what other servers’ honeypots caught today, through the Guard Network.',
    ],
    href: '/guide/protection/automod-triggers#how-scam-links-works',
    visual: <ScamVisual />,
  },
  {
    glow: 'from-g-orange/25',
    tile: 'RaidRed',
    name: 'Anti-raid',
    title: 'Shuts the door on raids.',
    points: [
      'Eight new accounts in a minute starts raid mode.',
      'Invites are paused, joiners kicked with a DM, and your mods pinged with one-press buttons.',
      'It ends 10 minutes after the last join, and undoes only what it changed.',
    ],
    href: '/guide/protection/anti-raid',
    visual: <RaidVisual />,
  },
  {
    glow: 'from-g-yellow/20',
    tile: 'ShieldRed',
    name: 'Anti-nuke',
    title: 'Undoes a nuke in one click.',
    points: [
      'An admin or bot deleting three channels in a minute loses their roles before the fourth.',
      'Restore rebuilds channels and roles from a snapshot, and unbans who they banned.',
      'Only the server owner can change it, so a hacked admin can’t turn it off first.',
    ],
    href: '/guide/protection/anti-nuke',
    visual: <NukeVisual />,
  },
  {
    glow: 'from-g-green/20',
    tile: 'VerifyGreen',
    name: 'Verification',
    title: 'Checks everyone at the door.',
    points: [
      'A captcha Guard draws itself, solved right inside Discord.',
      'Ban evaders spotted by an old avatar or name on a newer account.',
      'Lookalikes of your staff flagged before they DM anyone.',
    ],
    href: '/guide/protection/verification',
    visual: <JoinVisual />,
  },
] as const;

function ScamVisual() {
  return (
    <div className="space-y-2.5">
      <div className="rounded-lg border-l-4 bg-dc-card p-3.5 text-[13px]" style={{ borderLeftColor: RED }}>
        <p className="flex items-center gap-2 font-semibold text-white"><Emoji name="ScamRed" /> Scam link deleted</p>
        <p className="mt-1.5 font-mono text-[12px] text-dc-link line-through decoration-white/30">https://discord-gift.example/claim</p>
        <p className="mt-1 text-dc-muted">On the phishing list · posted by <Mention>@nelly</Mention></p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Chip emoji="Network" tone="red">Flagged by 3 servers</Chip>
        <Chip emoji="Timeout">Timed out 1d</Chip>
      </div>
    </div>
  );
}

function RaidVisual() {
  const bars = [2, 3, 2, 4, 3, 6, 11, 16, 14];
  return (
    <div className="space-y-2.5">
      <div className="rounded-lg bg-dc-card p-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-[13px]">
          <p className="flex items-center gap-2 font-semibold text-white"><Emoji name="RaidRed" /> Raid detected</p>
          <p className="font-mono text-[12px] text-[#ffb08a]">14 joins · 1 min</p>
        </div>
        <div className="mt-3 flex h-14 items-end gap-1.5" aria-hidden>
          {bars.map((height, index) => (
            <span key={index} className={`flex-1 rounded-sm ${index > 5 ? 'bg-g-orange' : 'bg-white/20'}`} style={{ height: `${(height / 16) * 100}%` }} />
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Chip emoji="Pause">Invites paused</Chip>
        <Chip emoji="Bell">Mods pinged</Chip>
      </div>
    </div>
  );
}

function NukeVisual() {
  const rows = [['#announcements', 'Channel'], ['#staff-chat', 'Channel'], ['Moderator', 'Role']];
  return (
    <div className="space-y-2.5">
      <div className="rounded-lg bg-dc-card p-3.5 text-[13px]">
        <p className="flex items-center gap-2 font-semibold text-white"><Emoji name="ShieldRed" /> <Mention>@farmer</Mention> lost their roles</p>
        <ul className="mt-2.5 space-y-1.5">
          {rows.map(([name, kind]) => (
            <li key={name} className="flex items-center justify-between rounded-md bg-black/20 px-2.5 py-1.5">
              <span className="flex items-center gap-2 text-dc-muted line-through decoration-white/25">{name}</span>
              <span className="flex items-center gap-1.5 text-[12px] text-[#5df0bd]"><Emoji name="Back" className="size-4" /> {kind} restored</span>
            </li>
          ))}
        </ul>
      </div>
      <Buttons>
        <Button emoji="Back" style="primary">Restore</Button>
        <Button emoji="Ban" style="danger">Ban</Button>
      </Buttons>
    </div>
  );
}

function JoinVisual() {
  return (
    <div className="space-y-2.5">
      <div className="rounded-lg bg-dc-card p-3.5">
        <p className="flex items-center gap-2 text-[13px] font-semibold text-white"><Emoji name="VerifyGreen" /> Type the characters to enter</p>
        <div className="mt-3 flex items-center justify-center gap-1.5 rounded-md bg-gradient-to-r from-tile-1/40 to-shield-dark/40 py-3" aria-hidden>
          {'K7Q2X'.split('').map((char, index) => (
            <span key={index} className="font-display text-3xl font-extrabold text-white" style={{ transform: `rotate(${[-8, 6, -4, 9, -6][index]}deg) translateY(${[0, 3, -2, 2, -1][index]}px)` }}>{char}</span>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Chip emoji="Gate" tone="green">Ban evader flagged</Chip>
        <Chip emoji="Hourglass">5 tries</Chip>
      </div>
    </div>
  );
}

function Quarters() {
  return (
    <section id="features" className="relative isolate scroll-mt-16 overflow-hidden py-24 sm:py-32">
      <Glow className="-left-40 top-20 size-[520px] bg-shield-dark/25" />
      <Glow className="-right-40 bottom-10 size-[560px] bg-tile-1/15" />
      <div aria-hidden className="dot-grid-ink absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <SectionHead
          kicker="Protection"
          tile="ShieldGreen"
          title="Four layers, one pipeline."
          lead="Every message and every join passes through the same layers, in order. Whatever one layer stops, the next leaves alone, so nobody is punished twice."
        />
        <RevealList className="mt-14 grid gap-5 lg:grid-cols-2" stagger={0.12}>
          {QUARTERS.map((quarter) => (
            <RevealItem key={quarter.title} className="flex">
              <article className="lift group relative flex w-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-fd-card/80 p-5 backdrop-blur sm:p-8">
                <div aria-hidden className={`pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b ${quarter.glow} to-transparent opacity-40`} />
                <div className="relative flex flex-1 flex-col">
                  <p className="flex items-center gap-2.5 font-mono text-[13px] text-fd-muted-foreground">
                    <Tile name={quarter.tile} size={30} className="ring-1 ring-white/10" /> {quarter.name}
                  </p>
                  <h3 className="display mt-4 text-[26px] leading-[1.1] sm:text-[32px]">{quarter.title}</h3>
                  <div className="mt-6 rounded-2xl border border-white/[0.06] bg-dc-bg/80 p-3 shadow-xl shadow-black/20 sm:p-4">{quarter.visual}</div>
                  <ul className="mt-6 space-y-3">
                    {quarter.points.map((point) => (
                      <li key={point} className="flex gap-3 text-[15px] leading-snug text-fd-muted-foreground">
                        <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-fd-primary" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link href={quarter.href} className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold text-fd-primary hover:underline">
                    How {quarter.name.toLowerCase()} works <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealList>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------------------------------ */

const TRIGGERS = [
  'Message Spam', 'Repeated Messages', 'Spam Across Channels', 'Mass Mentions', 'Emoji Spam', 'Sticker Spam', 'Thread Spam',
  'Voice Hopping', 'Soundboard Spam', 'Blocked Words', 'Excessive Caps', 'Walls of Text', 'Zalgo Text', 'Copypastas', 'Polls',
  'Media Channel', 'Links', 'Discord Invites', 'Scam Links', 'Scam Images', 'Files', 'Guard Network', 'Discord AutoMod Rule',
];

const STEPS: { rail: string; when: ReactNode; actions: [emoji: string, label: string][] }[] = [
  { rail: 'bg-g-yellow', when: <>At least <b>2</b> within <b>30 seconds</b></>, actions: [['BinRed', 'Delete'], ['Warn', 'Warn']] },
  { rail: 'bg-g-orange', when: <>Reaching <b>4</b> within <b>10 minutes</b></>, actions: [['BinRed', 'Delete'], ['Timeout', 'Timeout 10m'], ['Bell', 'Alert']] },
  { rail: 'bg-g-red', when: <>Reaching <b>6</b> within <b>1 hour</b></>, actions: [['Ban', 'Ban'], ['Bell', 'Alert']] },
];

function AutoModLadder() {
  return (
    <section className="relative isolate overflow-hidden border-y border-fd-border bg-gradient-to-b from-night/70 via-fd-card/50 to-night/70">
      <Glow className="left-1/3 top-0 size-[520px] bg-shield-dark/20" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-2">
        <div>
          <SectionHead
            kicker="AutoMod"
            tile="AutomodBlue"
            title="Rules that remember."
            lead="Every hit is counted per member, over time. The first slip gets a warning, the sixth in an hour gets a ban, and nobody had to write a script for it."
          />
          <Facts className="mt-10" items={[
              { tile: 'Gavel', text: 'When several steps fire at once: one delete, the strongest punishment, one alert.' },
              { tile: 'Wrench', text: <><code className="font-mono text-[14px] text-fd-foreground">/automod test</code> shows what a message would do, without doing it.</> },
              { tile: 'Shield', text: 'Blocked Words can be copied into Discord’s own AutoMod, so they never show up at all.' },
              { tile: 'Members', text: 'Stricter for new members, looser for regulars, or the same for everyone.' },
          ]} />
        </div>

        <Window>
          <div className="py-3">
            <Message time="Today at 18:40" above={<UsedCommand who="clyde" command="/settings" />}>
              <Container>
                <div>
                  <p className="flex items-center gap-2 text-[17px] font-bold text-white">
                    <Emoji name="AutomodBlue" /> AutoMod / Repeated Messages
                  </p>
                  <p className="mt-1">The same or a very similar message as one of their last few.</p>
                </div>
                <Divider />
                <p className="flex flex-wrap items-center gap-x-2 text-[13.5px]">
                  <Emoji name="Members" /> <b className="text-white">Applies to</b> New members · every channel
                </p>
                <Divider />
                <ol className="space-y-2.5">
                  {STEPS.map((step, index) => (
                    <li key={index} className="flex gap-3 rounded-md bg-black/20 p-3">
                      <span className={`w-1 shrink-0 rounded-full ${step.rail}`} />
                      <div className="min-w-0 space-y-2">
                        <p className="text-[13.5px] [&_b]:text-white">
                          <span className="mr-2 font-mono text-[11px] uppercase tracking-wider text-dc-muted">Step {index + 1}</span>
                          {step.when}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {step.actions.map(([emoji, label]) => (
                            <span key={label} className="inline-flex items-center gap-1 rounded-md bg-dc-button px-2 py-0.5 text-[12px] text-white">
                              <Emoji name={emoji} className="size-3.5" /> {label}
                            </span>
                          ))}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
                <Buttons>
                  <Button emoji="Back">Back</Button>
                  <Button emoji="LeaveRed">Close</Button>
                </Buttons>
              </Container>
              <OnlyYou />
            </Message>
          </div>
        </Window>

        <div className="lg:col-span-2">
          <p className="mb-4 font-mono text-[13px] text-fd-muted-foreground">23 triggers, each with a preset</p>
          <ul className="flex flex-wrap gap-2">
            {TRIGGERS.map((trigger) => (
              <li key={trigger} className="rounded-lg border border-fd-border bg-fd-background px-3 py-1.5 text-sm">{trigger}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function UsedCommand({ who, command }: { who: string; command: string }) {
  return (
    <p className="mb-1 flex items-center gap-1.5 pl-[52px] text-[12.5px] text-dc-muted">
      <span className="h-2.5 w-6 rounded-tl-md border-l-2 border-t-2 border-dc-line" />
      <span className="font-medium text-[#a9b4ff]">{who}</span> used <span className="text-dc-link">{command}</span>
    </p>
  );
}

function OnlyYou() {
  return (
    <p className="flex items-center gap-1.5 text-[12px] text-dc-muted">
      <Eye className="size-3.5" /> Only you can see this · <span className="text-dc-link">Dismiss message</span>
    </p>
  );
}

/* ------------------------------------------------------------------------------------------------------------------ */

const TOOLS = [
  { tile: 'CaseFile', title: 'Cases', text: 'Every action is a numbered case. Search it, edit it, export it to CSV.' },
  { tile: 'Flag', title: 'Reports', text: 'Right-click, Report. Your mods get it with action buttons attached.' },
  { tile: 'Appeal', title: 'Ban appeals', text: 'An Appeal button in the ban DM. Accepting unbans with a fresh invite.' },
  { tile: 'Radar', title: 'Watchlist', text: 'Hear when someone you’re watching joins, renames or talks again.' },
  { tile: 'Connect', title: 'Ban Sync', text: 'Banned in one of your servers, banned in all. Both owners agree first.' },
  { tile: 'Members', title: 'Staff levels', text: 'Moderators and Helpers, each tier with its own allowed actions.' },
  { tile: 'Leaderboard', title: 'Mod stats', text: 'What each mod did over 7, 30 or 90 days, and hourly ban limits.' },
  { tile: 'Hourglass', title: 'Temporary actions', text: 'Temp bans, roles and channel mutes that end even after downtime.' },
  { tile: 'Broom', title: 'Purge everywhere', text: 'One member’s messages, or one link, gone from every channel.' },
  { tile: 'Speedometer', title: 'Auto Slowmode', text: 'Rises with the rush, and goes back once it’s calm.' },
  { tile: 'Notes', title: 'Audit logs', text: 'Analyst or cozy. Says who invited each member, too.' },
  { tile: 'Chart', title: 'Weekly digest', text: 'What Guard caught this week, with your security score.' },
];

function StaffTools() {
  return (
    <section className="relative isolate mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHead
        kicker="Moderation"
        tile="Gavel"
        title="For the people doing the work."
        lead="The day-to-day of running a server, with limits that keep a rogue mod in check."
      />
      <RevealList className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
        {TOOLS.map((tool) => (
          <RevealItem key={tool.title} className="group flex gap-4 rounded-2xl border border-fd-border bg-fd-card/60 p-5 backdrop-blur transition-colors duration-300 hover:border-fd-primary/40 hover:bg-fd-accent/40">
            <Tile name={tool.tile} size={44} className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
            <div>
              <h3 className="font-display text-lg font-semibold">{tool.title}</h3>
              <p className="mt-1 text-[15px] leading-snug text-fd-muted-foreground">{tool.text}</p>
            </div>
          </RevealItem>
        ))}
      </RevealList>
      <Link href="/guide/moderation/cases" className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-fd-primary hover:underline">
        Moderation guide <ArrowRight className="size-4" />
      </Link>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------------------------------ */

const CATEGORIES = [
  { emoji: 'Shield', name: 'Protection', sub: 'AutoMod · Honeypot · Gatekeeper · Anti-Raid · Verification · Anti-Nuke' },
  { emoji: 'Gavel', name: 'Moderation', sub: 'Moderation · Auto Slowmode · Reports · Ban Appeals · Watchlist · Ban Sync' },
  { emoji: 'Notes', name: 'Audit Logs', sub: 'Logs messages, members, roles, channels and more.' },
  { emoji: 'Folder', name: 'Server', sub: 'Weekly Digest · Backup & Restore' },
];

function SettingsPanel() {
  return (
    <section className="relative isolate mx-auto grid w-full max-w-7xl items-center gap-14 px-4 pb-24 sm:px-6 sm:pb-32 lg:grid-cols-2">
      <div className="lg:order-2">
        <SectionHead
          kicker="Setup"
          tile="Wrench"
          title="No dashboard. It’s all in /settings."
          lead="Every option is a page inside Discord, saved the moment you change it. Nothing to log into, nothing to keep in sync."
        />
        <Facts className="mt-10" items={[
            { tile: 'SparklesYellow', text: 'Quick Setup turns on the honeypot, AutoMod, anti-raid, anti-nuke and reports with one log channel.' },
            { tile: 'ShieldRed', text: 'Anti-nuke is owner-only, so a hacked admin can’t switch it off first.' },
            { tile: 'WarnOrange', text: 'Every page tells you what Guard can’t do with the permissions it has.' },
            { tile: 'Export', text: 'Back every setting up to a file, and restore it here or in another server.' },
          ]} />
      </div>

      <Window className="lg:order-1">
        <div className="py-3">
          <Message time="Today at 18:39" above={<UsedCommand who="clyde" command="/settings" />}>
            <Container>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="flex items-center gap-2 text-[17px] font-bold text-white"><Emoji name="Wrench" /> Settings</p>
                  <p className="mt-1">Everything saves as soon as you change it.</p>
                </div>
                <Button emoji="SparklesYellow" style="primary">Quick Setup</Button>
              </div>
              <Divider />
              {CATEGORIES.map((category, index) => (
                <div key={category.name} className="space-y-3">
                  {index > 0 && <Divider />}
                  <div>
                    <p className="flex items-center gap-2 font-semibold text-white"><Emoji name={category.emoji} /> {category.name}</p>
                    <Subtext>{category.sub}</Subtext>
                  </div>
                </div>
              ))}
              <Select placeholder="Pick a category" />
              <Buttons>
                <Button emoji="LeaveRed">Close</Button>
              </Buttons>
            </Container>
            <OnlyYou />
          </Message>
        </div>
      </Window>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------------------------------ */
