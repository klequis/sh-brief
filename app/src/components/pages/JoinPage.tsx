import type { Component } from 'solid-js';
import { For } from 'solid-js';
import { A } from '@solidjs/router';

import { zeffyMembershipCampaign } from '../../data/zeffyCampaign';
import OtherPaymentPages from './OtherPaymentPages';
import ZeffyFormLink from './ZeffyFormLink';

const principles = [
  { name: 'Knowledge', description: 'Understanding through observation and rational analysis.' },
  { name: 'Nature', description: 'Humans as part of natural evolutionary processes.' },
  { name: 'Ethics', description: 'Values grounded in human experience and needs.' },
  { name: 'Fulfillment', description: 'Personal satisfaction through service to ideals.' },
  { name: 'Relationships', description: 'Social connection as a source of meaning.' },
  { name: 'Service', description: 'Contributing to society enhances individual well-being.' },
  { name: 'Well-Being', description: 'Equality and diversity benefit communities and the environment.' },
];

// The Join page: what membership costs and gives, and the button to the Zeffy
// membership form. Took over the old Membership section of the scrolling page.
const JoinPage: Component = () => {
  return (
    <section id="join" class="section">
      <div class="container">
        <h1>Join</h1>
        <ul>
          <li>Individual Membership: $24 / year</li>
          <li>Couples Membership: $36 / year</li>
        </ul>
        <p>Your membership runs for one year from the day you join.</p>
        <p>
          Members may attend Board of Directors meetings, vote for Board members at
          the Annual Meeting, receive the latest issue of <em>Humanitas</em> (our
          newsletter), and access an exclusive discussion forum. Members may also
          serve on the Board.
        </p>
        <ZeffyFormLink
          zeffyFormUrl={zeffyMembershipCampaign.zeffyFormUrl}
          qrCodeImageUrl={zeffyMembershipCampaign.qrCodeImageUrl}
          buttonLabel="Join on Zeffy"
          qrCodeAlt="QR code that opens our Zeffy membership form"
          note="Memberships are handled by Zeffy on its website, which will open in a new tab."
        />
        <h2>Our Seven Core Principles</h2>
        <ul>
          <For each={principles}>
            {(principle) => (
              <li>
                <strong>{principle.name}</strong> — {principle.description}
              </li>
            )}
          </For>
        </ul>
        <p>
          Before joining, we encourage you to read{' '}
          <A href="/about-humanism" noScroll>
            About Humanism
          </A>
          .
        </p>
        <OtherPaymentPages currentPageId="join" />
      </div>
    </section>
  );
};

export default JoinPage;
