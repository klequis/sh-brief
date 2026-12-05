import type { Component } from 'solid-js';

import { zeffyCampaign } from '../../../data/zeffyCampaign';
import styles from './Donate.module.css';
import DonationProgress from './DonationProgress';

// Integration 1: a plain link to the Zeffy membership form, plus its QR code for
// flyers and the sign-in table.
// Integration 3: live progress toward the campaign's goal above them.
const Donate: Component = () => {
  return (
    <section id="donate" class="section">
      <div class="container">
        <h2>Donate</h2>
        <p>
          Stanislaus Humanists runs on its members and donors. Your donations pay for
          our events and outreach in the Central Valley.
        </p>
        <DonationProgress />
        {/* Two columns: the button with its note, and the QR code with its
            caption. They stack on a phone. */}
        <div class={styles.donateOptions}>
          <div class={styles.donateLinkColumn}>
            <p class={styles.donateNote}>
              Donations are handled by Zeffy on its website, which will open in a new
              tab.
            </p>
            <a
              class={styles.donateButton}
              href={zeffyCampaign.zeffyFormUrl}
              target="_blank"
              rel="noopener"
            >
              Donate
            </a>
          </div>
          <figure class={styles.qrCode}>
            <figcaption>Or scan with your phone's camera</figcaption>
            <img
              src={zeffyCampaign.qrCodeImageUrl}
              alt="QR code that opens our Zeffy membership form"
              width="160"
              height="160"
              loading="lazy"
            />
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Donate;
