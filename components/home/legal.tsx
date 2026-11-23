import type { ReactNode } from 'react';
import { TileBackdrop } from '@/components/home/tile-backdrop';
import { MaskLines, Reveal } from '@/components/motion/reveal';
import { SiteFooter } from '@/components/home/site-footer';
import { ComponentEmbedLink } from '@/components/component-embed-link';

interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/** A policy page: a blurple banner, a contents list that stays in view, and the sections */
export function LegalPage({ path, title, updated, intro, sections }: { path: string; title: string; updated: string; intro: ReactNode; sections: LegalSection[] }) {
  return (
    <>
      <ComponentEmbedLink path={path} />
      <main id="main" className="flex-1">
        <section className="relative isolate overflow-hidden text-white">
          <TileBackdrop />
          <div aria-hidden className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-36 sm:px-6 sm:pb-28 sm:pt-44">
            <p className="font-mono text-[13px] tracking-wide text-shield">Last updated {updated}</p>
            <h1 className="display mt-5 text-[13vw] sm:text-8xl">
              <MaskLines lines={[title]} />
            </h1>
            <Reveal delay={0.5} y={16}>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p>
            </Reveal>
          </div>
        </section>

        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[240px_1fr]">
          <nav aria-label="Contents" className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-[12px] uppercase tracking-wider text-fd-muted-foreground">On this page</p>
            <ol className="mt-4 space-y-2 border-l border-fd-border text-sm">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="-ml-px block border-l border-transparent py-0.5 pl-4 text-fd-muted-foreground transition-colors hover:border-fd-primary hover:text-fd-foreground">
                    {index + 1}. {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="legal max-w-3xl">
            {sections.map((section, index) => (
              <Reveal key={section.id} y={18}>
                <section id={section.id} className="scroll-mt-28">
                  <h2>
                    <span className="mr-3 font-mono text-sm text-fd-primary">{String(index + 1).padStart(2, '0')}</span>
                    {section.title}
                  </h2>
                  {section.body}
                </section>
              </Reveal>
            ))}
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
