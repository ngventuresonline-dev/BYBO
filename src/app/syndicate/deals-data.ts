import type { ArtName } from './Art';

/** Real businesses, described without their names. Revenue and terms go only to approved investors. */
export type Deal = {
  art: ArtName;
  title: string;
  sector: string;
  about: string;
  customers: string;
  model: string;
  /** The same, short enough for the hero list. */
  earns: string;
  /** Shown on the card when BYBO or its parent has an interest in the business. */
  related?: string;
};

export const DEALS: Deal[] = [
  {
    art: 'ai',
    title: 'AI lead conversion platform',
    sector: 'AI software, B2B',
    about: 'Answers, qualifies and follows up every customer enquiry across phone calls, WhatsApp, web chat and Instagram, then books the appointment.',
    customers: 'Clinics, real estate, online stores, education and service businesses',
    model: 'Monthly subscription plus usage packs',
    earns: 'Monthly subscription',
  },
  {
    art: 'property',
    title: 'Commercial property platform',
    sector: 'Proptech, Bengaluru',
    about: 'Matches restaurant and retail brands with shops and showrooms for rent, ranked on real rent, catchment and competition data.',
    customers: 'Restaurant, café and retail brands opening new outlets, and property owners',
    model: 'One-time plans and a success fee when a lease is signed',
    earns: 'Plans and success fees',
    related: 'Shares ownership with BYBO Syndicate',
  },
];
