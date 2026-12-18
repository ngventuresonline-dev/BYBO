import type { ArtName } from './Art';

/**
 * Real businesses, described without their names. Revenue is the money each
 * business collected from customers, before costs. Publish a figure only once
 * the business has confirmed it; leave it null until then. Set `checked` only
 * when BYBO has matched the figure against that source itself.
 */
export type Deal = {
  art: ArtName;
  title: string;
  sector: string;
  about: string;
  customers: string;
  model: string;
  /** For the ranked list: a filter label, one line on what it does, and how it earns in two or three words. */
  kind: string;
  short: string;
  earns: string;
  /** Monthly revenue in lakh, used only to order the list. */
  sortLakh: number;
  /** Real ways customers use the business today. */
  uses: string[];
  /** A plain fact an investor should know before reading the listing. */
  note?: string;
  monthly: string | null;
  yearly: string | null;
  /** The months the monthly figure covers, e.g. "Sep to Nov 2026". */
  period: string | null;
  /** What BYBO checked the figures against, e.g. "bank statements". */
  checked: string | null;
};

export const DEALS: Deal[] = [
  {
    art: 'ai',
    title: 'AI lead conversion platform',
    sector: 'AI software, B2B',
    about: 'Answers, qualifies and follows up every customer enquiry across phone calls, WhatsApp, web chat and Instagram, then books the appointment.',
    customers: 'Clinics, real estate, online stores, education and service businesses',
    model: 'Monthly subscription plus usage packs',
    kind: 'AI software', uses: ['Clinics booking appointments over WhatsApp and calls', 'Real estate teams qualifying buyers and booking site visits', 'Online stores following up abandoned carts', 'Coaching institutes qualifying student enquiries', 'Gyms and studios booking trial sessions', 'Car dealers booking test drives'], short: 'Answers and follows up every customer enquiry', earns: 'Monthly subscription', sortLakh: 1,
    monthly: null, yearly: null, period: null, checked: null,
  },
  {
    art: 'property',
    title: 'Commercial property platform',
    sector: 'Proptech, Bengaluru',
    about: 'Matches restaurant and retail brands with shops and showrooms for rent, ranked on real rent, catchment and competition data.',
    customers: 'Restaurant, café and retail brands opening new outlets, and property owners',
    model: 'One-time plans and a success fee when a lease is signed',
    kind: 'Proptech', uses: ['Café and quick-service brands finding their next outlet', 'Retail brands shortlisting high-street shops', 'Property owners filling empty shops', 'Expansion teams comparing rent and footfall across areas'], short: 'Matches brands with shops for rent, Bengaluru', earns: 'Plans and success fees', sortLakh: 2.5,
    monthly: null, yearly: null, period: null, checked: null,
  },
  {
    art: 'marketing',
    title: 'AI-first marketing studio',
    sector: 'Marketing and business apps',
    about: 'Runs customer acquisition, brand management, content and ads for brands using AI, and builds business apps for them.',
    customers: 'Consumer brands, film and entertainment, retail and growing businesses',
    model: 'Project fees and monthly retainers',
    kind: 'Marketing', uses: ['AI ad films for consumer brands', 'Product launch campaigns', 'Brand management and social content', 'Lead systems and business apps'], short: 'AI-led marketing, ads and business apps for brands', earns: 'Projects and retainers', sortLakh: 0,
    monthly: null, yearly: null, period: null, checked: null,
  },
  {
    art: 'studio',
    title: 'AI systems and digital studio',
    sector: 'AI and web services, Bengaluru',
    about: 'Designs and builds AI systems, websites, apps and brand films for growing Indian businesses, and runs its own website and video studios online.',
    customers: 'Growing Indian businesses across clinics, real estate, retail, food and services',
    model: 'Project fees, monthly plans and studio subscriptions',
    kind: 'AI services', uses: ['AI systems that take repeat work off a team', 'Websites for clinics, real estate and retail', 'Mobile apps for customers and staff', 'Brand films and short videos'], short: 'AI systems, websites, apps and films, Bengaluru', earns: 'Projects and subscriptions', sortLakh: 0,
    monthly: null, yearly: null, period: null, checked: null,
    note: 'This is the business that runs BYBO Syndicate',
  },
];

export const ON_REQUEST = 'After approval';
