import type { Component, JSX } from 'solid-js';

import styles from './PaymentPage.module.css';

// The button that opens a Zeffy form, with its note, next to the form's QR code
// for flyers and the sign-in table. Two columns that stack on a phone.
const ZeffyFormLink: Component<{
  zeffyFormUrl: string;
  qrCodeImageUrl: string;
  buttonLabel: string;
  /** Alt text for the QR code: says which form it opens. */
  qrCodeAlt: string;
  note?: JSX.Element;
}> = (props) => {
  return (
    <div class={styles.zeffyOptions}>
      <div class={styles.zeffyLinkColumn}>
        <p class={styles.zeffyNote}>
          {props.note ?? 'Payments are handled by Zeffy on its website, which will open in a new tab.'}
        </p>
        <a class={styles.zeffyButton} href={props.zeffyFormUrl} target="_blank" rel="noopener">
          {props.buttonLabel}
        </a>
      </div>
      <figure class={styles.qrCode}>
        <figcaption>Or scan with your phone's camera</figcaption>
        <img src={props.qrCodeImageUrl} alt={props.qrCodeAlt} width="160" height="160" loading="lazy" />
      </figure>
    </div>
  );
};

export default ZeffyFormLink;
