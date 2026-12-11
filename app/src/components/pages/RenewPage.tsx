import type { Component } from 'solid-js';

import { siteConfig } from '../../data/site';
import { zeffyMembershipCampaign } from '../../data/zeffyCampaign';
import OtherPaymentPages from './OtherPaymentPages';
import styles from './PaymentPage.module.css';

// The Renew page. Renewing happens through Zeffy's own emails, not this site:
// Zeffy knows each member's expiry date and sends them a personal Renew button
// that opens the membership form already filled in. The site can't do that,
// because it doesn't know who's visiting. So this page tells members to look
// for that email, and only falls back to the public, empty form.
// Source: https://support.zeffy.com/set-up-membership-renewal-reminder-emails-ks5to
const RenewPage: Component = () => {
  return (
    <section id="renew" class="section">
      <div class="container">
        <h1>Renew</h1>
        <p>Your membership runs for one year from the day you joined or last renewed.</p>
        <p>
          <strong>Look in your inbox for an email from Zeffy</strong>, our payment
          service, about your membership:
        </p>
        <ul>
          <li>
            If you chose automatic renewal when you paid, Zeffy emails you a reminder
            before your membership ends, then renews it with the same card. You
            don't need to do anything.
          </li>
          <li>
            Otherwise, Zeffy emails you 30 days before your membership ends, and again
            on the day it ends. Click the <strong>Renew</strong> button in that email:
            it opens the form with your details already filled in.
          </li>
        </ul>
        <p class={styles.zeffyNote}>
          Lost the email?{' '}
          <a href={zeffyMembershipCampaign.zeffyFormUrl} target="_blank" rel="noopener">
            Renew here
          </a>{' '}
          (opens Zeffy's membership form in a new tab; you'll fill in your details
          yourself). Questions? Email{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
        <OtherPaymentPages currentPageId="renew" />
      </div>
    </section>
  );
};

export default RenewPage;
