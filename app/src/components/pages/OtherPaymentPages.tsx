import type { Component } from 'solid-js';
import { For } from 'solid-js';
import { A } from '@solidjs/router';

import { paymentPageLinks } from '../../data/site';
import type { PaymentPageId } from '../../data/site';
import styles from './PaymentPage.module.css';

// The question in front of each page's link, so a visitor on the wrong page can
// tell which of the other two is theirs.
const questionBeforePageLink: Record<PaymentPageId, string> = {
  join: 'Not a member yet?',
  renew: 'Already a member?',
  donate: 'Want to give without joining, or give more?',
};

/** The bottom of the Join, Renew and Donate pages: links to the other two. */
const OtherPaymentPages: Component<{ currentPageId: PaymentPageId }> = (props) => {
  const otherPageLinks = () =>
    paymentPageLinks.filter((link) => link.id !== props.currentPageId);

  return (
    <nav class={styles.otherPaymentPages} aria-label="Other ways to support us">
      <ul>
        <For each={otherPageLinks()}>
          {(link) => (
            <li>
              {questionBeforePageLink[link.id]}{' '}
              <A href={link.href} noScroll>
                {link.label}
              </A>
            </li>
          )}
        </For>
      </ul>
    </nav>
  );
};

export default OtherPaymentPages;
