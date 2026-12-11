import type { Component } from 'solid-js';

import { zeffyDonationCampaign } from '../../data/zeffyCampaign';
import DonationProgress from './DonationProgress';
import OtherPaymentPages from './OtherPaymentPages';
import ZeffyFormLink from './ZeffyFormLink';

// The Donate page: the amount raised so far, live from the Zeffy API, and the
// button to the Zeffy donation form. Took over the old Donate section of the
// scrolling page.
const DonatePage: Component = () => {
  return (
    <section id="donate" class="section">
      <div class="container">
        <h1>Donate</h1>
        <p>
          Stanislaus Humanists runs on its members and donors. Your donations pay for
          our events and outreach in the Central Valley.
        </p>
        <p>You can give once, or every month.</p>
        <DonationProgress />
        <ZeffyFormLink
          zeffyFormUrl={zeffyDonationCampaign.zeffyFormUrl}
          qrCodeImageUrl={zeffyDonationCampaign.qrCodeImageUrl}
          buttonLabel="Donate on Zeffy"
          qrCodeAlt="QR code that opens our Zeffy donation form"
          note="Donations are handled by Zeffy on its website, which will open in a new tab."
        />
        <OtherPaymentPages currentPageId="donate" />
      </div>
    </section>
  );
};

export default DonatePage;
