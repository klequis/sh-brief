export interface MailingAddress {
  poBox: string;
  city: string;
  /** Two-letter state code, e.g. 'CA'. */
  region: string;
  postalCode: string;
}

export const siteConfig = {
  orgName: 'Stanislaus Humanists',
  // Canonical origin, no trailing slash. Structured data needs absolute URLs,
  // and the canonical/Open Graph tags will need this too.
  url: 'https://stanislaus-humanists.org',
  tagline: 'science | art | compassion',
  email: 'welcome@stanislaus-humanists.org',
  // Kept as parts rather than one string so the JSON-LD PostalAddress and the
  // text on the Contact section can't drift apart. formatMailingAddress()
  // renders the display form.
  mailingAddress: {
    poBox: '4476',
    city: 'Modesto',
    region: 'CA',
    postalCode: '95352',
  } satisfies MailingAddress,
  founded: '2012',
  // Where members actually come from — the group is based in Modesto but is not
  // limited to Stanislaus County. Emitted as areaServed in the JSON-LD.
  areaServed: [
    'Stanislaus County, California',
    'San Joaquin County, California',
    'Merced County, California',
    'Tuolumne County, California',
    'Calaveras County, California',
  ],
  // Chapter of the American Humanist Association since November 20, 2013.
  parentOrg: {
    name: 'American Humanist Association',
    url: 'https://americanhumanist.org',
  },
  social: {
    facebook: 'https://www.facebook.com/groups/humanisthall/',
    meetup: 'https://www.meetup.com/Stanislaus-Humanists/',
    youtube: 'https://www.youtube.com/channel/UCE3x-htbRsEdutGlt7kNzZg/',
  },
  copyright: '© Stanislaus Humanists Inc.',
};

export function formatMailingAddress(address: MailingAddress): string {
  return `PO Box ${address.poBox}, ${address.city}, ${address.region} ${address.postalCode}`;
}

// "id" is the id of the <section> the link scrolls to, which the scroll-spy in
// the header needs to map a scroll position back to a link. Keep this array in
// the same order the sections appear in Sections.tsx — createActiveSection
// walks it top to bottom. These are the pills in the header.
export const sectionLinks = [
  { label: 'Home', href: '/', id: 'home' },
  { label: 'About Us', href: '/about-us', id: 'about-us' },
  { label: 'About Humanism', href: '/about-humanism', id: 'about-humanism' },
  { label: 'Contact', href: '/contact', id: 'contact' },
];

// Join, Renew and Donate: each is a page of its own (App.tsx), not a section
// of the scrolling page. They are buttons on the right of the header, like the
// "Join | Renew | Donate" links on the old Wild Apricot site, so they read as
// things to do rather than more sections to read.
export const paymentPageLinks = [
  { label: 'Join', href: '/join', id: 'join' },
  { label: 'Renew', href: '/renew', id: 'renew' },
  { label: 'Donate', href: '/donate', id: 'donate' },
] as const;

export type PaymentPageId = (typeof paymentPageLinks)[number]['id'];

/** Whether a router pathname ("/join") is one of the three payment pages. */
export function isPaymentPagePath(pathname: string): boolean {
  return paymentPageLinks.some((link) => link.href === pathname);
}
