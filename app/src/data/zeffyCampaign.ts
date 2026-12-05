// The Zeffy campaign the Donate section points at. All values are copied from
// the campaign's Share dialog in the Zeffy dashboard. It is "Stanislaus
// Humanists Membership", a membership form with two rates: Individual
// Membership $24 and Family Membership $36. It has no goal set in Zeffy, so
// the section shows the amount raised without a progress bar.
//
// The form is live: joining through it charges a real card.
export const zeffyCampaign = {
  campaignTitle: 'Stanislaus Humanists Membership',
  /** The campaign's id in the Zeffy API, used by /api/donation-progress. */
  campaignId: 'd2c2dd27-f178-4486-90c4-cd32fb0b535c',
  /** Public membership form. The QR code below points here too. */
  zeffyFormUrl: 'https://www.zeffy.com/ticketing/stanislaus-humanists-membership',
  /** PNG served by Zeffy, ready to print. */
  qrCodeImageUrl:
    'https://api.zeffy.com/share-kit/d2c2dd27-f178-4486-90c4-cd32fb0b535c/qr-code.png',
};
