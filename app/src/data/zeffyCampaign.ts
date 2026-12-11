// The two Zeffy campaigns the site points at. Values come from each campaign's
// Share dialog in the Zeffy dashboard (or the Zeffy share kit).
//
// Which Zeffy campaign type each flow uses:
//   Join   -> Membership campaign (sign-ups, expiry dates, renewal emails)
//   Renew  -> the same Membership campaign, reached through Zeffy's renewal
//             email; the Renew page links here only as a fallback
//   Donate -> Donation Campaign (one-time and monthly gifts)
//
// Both forms are live: paying through them charges a real card.

/** "Stanislaus Humanists Membership": Individual Membership $24, Couples Membership $36, one year from the payment date. */
export const zeffyMembershipCampaign = {
  campaignTitle: 'Stanislaus Humanists Membership',
  /** The campaign's id in the Zeffy API. */
  campaignId: 'd2c2dd27-f178-4486-90c4-cd32fb0b535c',
  /** Public membership form, opened empty. The QR code below points here too. */
  zeffyFormUrl: 'https://www.zeffy.com/ticketing/stanislaus-humanists-membership',
  /** PNG served by Zeffy, ready to print. */
  qrCodeImageUrl:
    'https://api.zeffy.com/share-kit/d2c2dd27-f178-4486-90c4-cd32fb0b535c/qr-code.png',
};

// PLACEHOLDER until Carl creates the real donation form (one-time and monthly
// gifts) in Zeffy. For now this is the old "Donation Campaign", which still has
// Zeffy's sample text and is due to be archived. Replace all four values with
// the new form's.
export const zeffyDonationCampaign = {
  campaignTitle: 'Donation Campaign',
  /** The campaign's id in the Zeffy API, used by /api/donation-progress. */
  campaignId: 'e4eec091-32f9-477d-af20-47421ed4c53a',
  /** Public donation form. The QR code below points here too. */
  zeffyFormUrl: 'https://www.zeffy.com/donation-form/text-campaign',
  /** PNG served by Zeffy, ready to print. */
  qrCodeImageUrl:
    'https://api.zeffy.com/share-kit/e4eec091-32f9-477d-af20-47421ed4c53a/qr-code.png',
};
