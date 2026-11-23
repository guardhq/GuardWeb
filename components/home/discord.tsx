/* eslint-disable @next/next/no-img-element -- emoji are tiny, pre-sized PNGs shown inline like Discord does */
import type { ReactNode } from 'react';

/**
 * Small pieces for drawing Discord messages the way Guard sends them. They always use Discord's dark theme, so they
 * look the same on the light and dark site.
 */

export function Emoji({ name, className = '' }: { name: string; className?: string }) {
  return (
    <img
      src={`/brand/emojis/${name}.svg`}
      alt=""
      width={20}
      height={20}
      className={`inline-block size-[1.3em] shrink-0 align-[-0.3em] ${className}`}
    />
  );
}

/** A labelled line in an embed: `<emoji> **Label:** value` */
export function Line({ emoji, label, children }: { emoji: string; label: string; children: ReactNode }) {
  return (
    <p className="flex gap-1.5">
      <Emoji name={emoji} />
      <span>
        <b className="font-semibold text-white">{label}:</b> {children}
      </span>
    </p>
  );
}

export function Mention({ children }: { children: ReactNode }) {
  return <span className="rounded-[3px] bg-g-blurple/30 px-0.5 font-medium text-[#c9cdfb]">{children}</span>;
}

export function Subtext({ children }: { children: ReactNode }) {
  return <p className="text-[12px] leading-snug text-dc-muted">{children}</p>;
}

export function Window({ title, topic, children, className = '' }: { title?: string; topic?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/[0.07] bg-dc-bg text-[14px] leading-[1.4] text-dc-text shadow-2xl shadow-black/30 ${className}`}>
      {title && (
        <div className="flex min-w-0 items-center gap-2 border-b border-black/30 px-4 py-2.5">
          <span className="text-lg leading-none text-dc-muted">#</span>
          <span className="font-semibold text-white">{title}</span>
          {topic && <span className="hidden min-w-0 truncate border-l border-dc-line pl-2 text-[13px] text-dc-muted sm:block">{topic}</span>}
        </div>
      )}
      {children}
    </div>
  );
}

/** A message from Guard, or from a member when `author` is given */
export function Message({
  author,
  color = '#dbdee1',
  initial,
  time = 'Today at 14:02',
  dimmed,
  above,
  children,
}: {
  author?: string;
  color?: string;
  initial?: string;
  time?: string;
  dimmed?: boolean;
  above?: ReactNode;
  children: ReactNode;
}) {
  const bot = !author;
  return (
    <div className="px-4 py-2">
      {above}
      <div className="flex gap-3">
        {bot ? (
          <img src="/brand/logo.svg" alt="" width={40} height={40} className="size-10 shrink-0 rounded-full" />
        ) : (
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full text-[15px] font-semibold text-white" style={{ background: color }}>
            {initial ?? author[0]?.toUpperCase()}
          </div>
        )}
        <div className={`min-w-0 flex-1 ${dimmed ? 'opacity-45' : ''}`}>
          <div className="flex flex-wrap items-center gap-x-1.5">
            <span className="font-medium" style={{ color: bot ? '#ffffff' : color }}>{bot ? 'Guard' : author}</span>
            {bot && <span className="rounded-[3px] bg-g-blurple px-1 text-[10px] font-semibold leading-[15px] text-white">APP</span>}
            <span className="text-[12px] text-dc-muted">{time}</span>
          </div>
          <div className="mt-0.5 space-y-2 break-words">{children}</div>
        </div>
      </div>
    </div>
  );
}

/** A classic embed, with a colored bar on the left */
export function Embed({ color, title, children }: { color: string; title?: string; children: ReactNode }) {
  return (
    <div className="max-w-[520px] rounded-[4px] border-l-4 bg-dc-card px-3.5 py-3" style={{ borderLeftColor: color }}>
      {title && <p className="mb-2 font-semibold text-white">{title}</p>}
      <div className="space-y-1 text-[13.5px]">{children}</div>
    </div>
  );
}

/** A Components V2 container: Guard's panels, warnings and alerts */
export function Container({ accent, children }: { accent?: string; children: ReactNode }) {
  return (
    <div
      className={`max-w-[540px] space-y-3 rounded-lg border border-white/[0.06] bg-dc-card p-4 ${accent ? 'border-l-4' : ''}`}
      style={accent ? { borderLeftColor: accent } : undefined}
    >
      {children}
    </div>
  );
}

export function Divider() {
  return <hr className="border-dc-line" />;
}

const BUTTON_STYLES = {
  secondary: 'bg-dc-button text-white',
  primary: 'bg-g-blurple text-white',
  success: 'bg-[#248046] text-white',
  danger: 'bg-[#da373c] text-white',
} as const;

export function Button({ emoji, style = 'secondary', disabled, children }: { emoji?: string; style?: keyof typeof BUTTON_STYLES; disabled?: boolean; children: ReactNode }) {
  return (
    <span className={`inline-flex h-8 select-none items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium ${BUTTON_STYLES[style]} ${disabled ? 'opacity-50' : ''}`}>
      {emoji && <Emoji name={emoji} className="size-[18px]" />}
      {children}
    </span>
  );
}

export function Buttons({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-2">{children}</div>;
}

export function Select({ placeholder }: { placeholder: string }) {
  return (
    <div className="flex h-10 select-none items-center justify-between rounded-lg border border-black/40 bg-dc-side px-3 text-[13.5px] text-dc-muted">
      {placeholder}
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </div>
  );
}

export function CodeBlock({ children }: { children: ReactNode }) {
  return <pre className="whitespace-pre-wrap rounded-[4px] border border-black/30 bg-dc-side p-2 font-mono text-[12px] text-dc-text">{children}</pre>;
}
