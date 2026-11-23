import type { Metadata } from 'next';
import { LegalPage } from '@/components/home/legal';
import { links } from '@/lib/shared';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What data Guard collects in your Discord server, why, how long it is kept, and how to have it removed.',
  alternates: { canonical: '/privacy' },
  openGraph: { url: '/privacy', title: 'Privacy Policy · Guard', description: 'What Guard stores about your server and members, and how to have it removed.' },
  twitter: { card: 'summary_large_image', title: 'Privacy Policy · Guard', description: 'What Guard stores about your server and members, and how to have it removed.' },
};

const support = links.support ? <a href={links.support}>support server</a> : 'support server';

export default function PrivacyPage() {
  return (
    <LegalPage
      path="/privacy"
      title="Privacy Policy"
      updated="November 23, 2026"
      intro="Guard is a moderation bot for Discord. This policy explains what it stores about your server and its members, why, and how you can have it removed."
      sections={[
        {
          id: 'scope',
          title: 'Who this covers',
          body: (
            <>
              <p>
                This policy applies to the Guard bot (“Guard”, “we”) when it is in a Discord server, and to this website. It does not
                cover Discord itself, which has its own policies.
              </p>
              <p>
                Server owners and admins choose to add Guard and which features to turn on. Members of a server where Guard is
                active are covered too, which is why this page is public.
              </p>
            </>
          ),
        },
        {
          id: 'collect',
          title: 'What Guard collects',
          body: (
            <>
              <p>Guard only collects what its features need, and only in servers where it has been added:</p>
              <ul>
                <li><b>Settings.</b> Your server, channel and role IDs, and every option you set in <code>/settings</code>.</li>
                <li>
                  <b>Moderation records.</b> Cases for warnings, timeouts, kicks, bans and quarantines: the member and moderator IDs
                  and display names at the time, the reason, duration, evidence links, notes, and any ban appeal text.
                </li>
                <li>
                  <b>Member data for protection.</b> User IDs with when they joined and which invite they used, pending
                  verifications, watchlist entries, raid records, and, for banned accounts, the avatar hash and a simplified form of
                  the username, so ban evaders can be spotted.
                </li>
                <li>
                  <b>Server structure.</b> Snapshots of your roles and channels (names, order and permissions), so anti-nuke can
                  rebuild them after an attack.
                </li>
                <li>
                  <b>Messages.</b> Guard reads messages in channels it can see, to run AutoMod and the honeypot. It keeps a short
                  history per member in memory only: their last 20 messages for an hour, with the text of the latest 5 cut to 300
                  characters. This is not written to the database.
                </li>
                <li>
                  <b>Diagnostics.</b> Errors and warnings, which can include server and user IDs, so we can fix problems.
                </li>
              </ul>
              <p>
                Guard does not collect passwords, payment details, or anything from direct messages other than its own
                conversations with a member (for example a verification or an appeal).
              </p>
            </>
          ),
        },
        {
          id: 'use',
          title: 'How it is used',
          body: (
            <>
              <p>
                To run the features you enabled: detect and act on spam, scams, raids and hacked accounts, keep moderation records,
                verify new members, restore a server after a nuke, and send the logs and digests you ask for. We do not sell data, show
                ads, or use it to profile members.
              </p>
              <p>
                Logs you turn on are posted to channels in your own server, where they are stored by Discord and visible to whoever
                you let see those channels. They can include message text, for example the message that triggered the honeypot.
              </p>
            </>
          ),
        },
        {
          id: 'sharing',
          title: 'Who it is shared with',
          body: (
            <>
              <ul>
                <li><b>Discord</b>, because Guard runs on it. Discord’s own policies apply to everything on its platform.</li>
                <li><b>Our hosting and database providers</b>, who store and process data for us and may not use it for their own purposes.</li>
                <li>
                  <b>Other servers, only if you opt in.</b> With the <a href="/guide/protection/guard-network">Guard Network</a>, links,
                  invites and files from accounts your honeypot caught are reported to a shared store, and expire after 24 hours.
                  With <a href="/guide/moderation/ban-sync">Ban Sync</a>, bans are shared with the servers you link, with both owners’ agreement.
                </li>
                <li><b>Authorities</b>, when the law requires it.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'retention',
          title: 'How long it is kept',
          body: (
            <>
              <ul>
                <li>The in-memory message history lasts an hour, and is lost whenever Guard restarts.</li>
                <li>Server snapshots keep the latest three, plus the last one before an incident.</li>
                <li>Guard Network reports expire after 24 hours. Verification and scheduled actions are removed once done.</li>
                <li>
                  Settings and moderation records are kept while Guard is in your server, and afterwards, so that your setup and
                  cases are still there if you add Guard back. Ask us to delete them any time (see below).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'rights',
          title: 'Your choices',
          body: (
            <>
              <p>
                Server admins can remove Guard at any time, turn features off in <code>/settings</code>, and back up or export their
                cases. Members who want a record corrected or removed should ask the server’s moderators first, since the server decides
                its own moderation.
              </p>
              <p>
                You can also ask us directly, in our {support}, to access, correct or delete data we hold about you or your server,
                or to stop processing it. Depending on where you live, you may have these rights by law, and we will honor them. We
                may need to confirm who you are first.
              </p>
            </>
          ),
        },
        {
          id: 'website',
          title: 'This website',
          body: (
            <>
              <p>
                The site has no accounts, no ads and no tracking. It remembers your light or dark choice in your browser. Our host
                may log standard request details, such as your IP address and browser, for security and reliability.
              </p>
            </>
          ),
        },
        {
          id: 'security',
          title: 'Security and children',
          body: (
            <>
              <p>
                Data travels to and from Discord over encrypted connections, and is kept in access-controlled databases. Anti-nuke settings can only be
                changed by a server’s owner. No system is perfectly secure, so we cannot promise absolute safety.
              </p>
              <p>Guard is for people old enough to use Discord, at least 13 in most places. We do not knowingly collect data from younger children.</p>
            </>
          ),
        },
        {
          id: 'changes',
          title: 'Changes and contact',
          body: (
            <>
              <p>
                If we change this policy, the date at the top changes too, and larger changes are announced in our {support}.
                Questions are welcome there.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
