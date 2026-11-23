import type { Metadata } from 'next';
import { LegalPage } from '@/components/home/legal';
import { links } from '@/lib/shared';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The rules for adding Guard to a Discord server and using this website.',
  alternates: { canonical: '/terms' },
  openGraph: { url: '/terms', title: 'Terms of Service · Guard', description: 'The rules for adding Guard to a Discord server and using this website.' },
  twitter: { card: 'summary_large_image', title: 'Terms of Service · Guard', description: 'The rules for adding Guard to a Discord server and using this website.' },
};

const support = links.support ? <a href={links.support}>support server</a> : 'support server';

export default function TermsPage() {
  return (
    <LegalPage
      path="/terms"
      title="Terms of Service"
      updated="November 23, 2026"
      intro="By adding Guard to a server, or using this website, you agree to these terms. They are short on purpose."
      sections={[
        {
          id: 'accepting',
          title: 'Accepting these terms',
          body: (
            <>
              <p>
                You must follow Discord’s <a href="https://discord.com/terms">Terms of Service</a> and{' '}
                <a href="https://discord.com/guidelines">Community Guidelines</a> whenever you use Guard. If you add Guard to a server,
                you confirm you have the right to manage it, and you agree to these terms for that server.
              </p>
            </>
          ),
        },
        {
          id: 'service',
          title: 'What Guard is',
          body: (
            <>
              <p>
                Guard is a moderation bot: AutoMod, a honeypot, anti-raid, anti-nuke, verification, cases and logs. It helps your
                moderators, it does not replace them, and it will not catch everything. Features can change, and Guard may be
                unavailable at times, for example during updates.
              </p>
            </>
          ),
        },
        {
          id: 'responsibility',
          title: 'Your responsibilities',
          body: (
            <>
              <ul>
                <li>You choose which features to turn on and how strict they are, and you are responsible for the actions Guard takes under those settings.</li>
                <li>Guard can ban, kick, time out and delete automatically. Use <code>/automod test</code> and review your settings before relying on them.</li>
                <li>Guard needs strong permissions, and anti-nuke works best with Administrator. Keep its role high, and only give staff access you trust.</li>
                <li>Tell your members how moderation works in your server, and follow the laws that apply to you.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'prohibited',
          title: 'What you must not do',
          body: (
            <>
              <ul>
                <li>Use Guard to harass, discriminate against, or target people, or to break the law.</li>
                <li>Report false catches to the Guard Network or Ban Sync, or try to poison them.</li>
                <li>Attack, overload, scrape or reverse engineer the hosted service, or get around its limits.</li>
                <li>Resell the hosted service, or pass it off as your own.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'termination',
          title: 'Ending use',
          body: (
            <>
              <p>
                You can remove Guard from your server at any time. We may limit or remove a server or user that breaks these
                terms or puts others at risk, with or without notice. See the <a href="/privacy">Privacy Policy</a> for what happens
                to your data afterwards.
              </p>
            </>
          ),
        },
        {
          id: 'liability',
          title: 'No warranty, limited liability',
          body: (
            <>
              <p>
                Guard and this website are provided “as is” and “as available”, without warranties of any kind. We are not
                responsible for missed or mistaken moderation actions, lost data, or downtime, and to the extent the law allows, we
                are not liable for indirect or consequential losses. Nothing here limits rights you cannot waive by law.
              </p>
            </>
          ),
        },
        {
          id: 'changes',
          title: 'Changes and contact',
          body: (
            <>
              <p>
                We may update these terms. Continuing to use Guard after a change means you accept it, and the date at the top will
                show when it last changed. Questions go to our {support}.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
