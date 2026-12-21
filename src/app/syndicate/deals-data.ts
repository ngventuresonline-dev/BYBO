import { Car, Container, Factory, HardHat, Sun, Tractor, Clapperboard, Dumbbell, Film, GraduationCap, Globe, HeartPulse, Home, Layers, Megaphone, Rocket, ShoppingCart, Smartphone, Store, Users, Workflow, type LucideIcon } from 'lucide-react';

/**
 * Real businesses listed on BYBO Syndicate. `meta` is each business's own
 * website meta description, word for word. Revenue stays "After approval"
 * on every listing; publish a figure only once the business confirms it.
 */
export type Deal = {
  id: string;
  brand: string;
  /** A logo file, or `mark` for a brand whose logo is its name set in type. */
  logo?: string;
  mark?: string;
  /** Set for a business that is not operating yet; the listing then says where it is meant to work, not who uses it. */
  stage?: string;
  /** Shown in place of the locked revenue figure, e.g. 'Pre-revenue'. */
  revenue?: string;
  /** Only the equity route is offered (no monthly payouts). */
  equityOnly?: boolean;
  site: string;
  meta: string;
  /** What kind of business it is, in a few words. */
  title: string;
  /** Filter label. */
  kind: string;
  sector: string;
  customers: string;
  model: string;
  earns: string;
  /** Real ways customers use the business today, each with an icon. */
  uses: { t: string; I: LucideIcon }[];
  /** A plain fact an investor should know before reading the listing. */
  note?: string;
};

export const DEALS: Deal[] = [
  {
    id: 'lokazen', brand: 'Lokazen', logo: '/syndicate/logos/lokazen.svg', site: 'lokazen.in',
    meta: 'Find shops, showrooms and restaurant space across 41 Bangalore zones. Matched to your brand using 47,000+ real outlets, not broker guesswork. Owners list their spaces with us.',
    title: 'Commercial property platform', kind: 'Proptech', sector: 'Proptech, Bengaluru',
    customers: 'Restaurant, café and retail brands opening new outlets, and property owners',
    model: 'One-time plans and a success fee when a lease is signed', earns: 'Plans and success fees',
    uses: [
      { t: 'Café and quick-service brands finding their next outlet', I: Store },
      { t: 'Retail brands shortlisting high-street shops', I: ShoppingCart },
      { t: 'Property owners filling empty shops', I: Home },
      { t: 'Expansion teams comparing rent and footfall across areas', I: Users },
    ],
  },
  {
    id: 'proxe', brand: 'PROXe', logo: '/syndicate/logos/proxe.png', site: 'goproxe.com',
    meta: 'AI lead conversion for SMBs. Every lead answered in seconds across chat, WhatsApp, Instagram, email and voice. Auto-qualify, follow-up, and convert.',
    title: 'AI lead conversion platform', kind: 'AI software', sector: 'AI software, B2B',
    customers: 'Clinics, real estate, online stores, coaching, gyms and car dealers',
    model: 'Monthly subscription plus usage packs', earns: 'Monthly subscription',
    uses: [
      { t: 'Clinics booking appointments over WhatsApp and calls', I: HeartPulse },
      { t: 'Real estate teams qualifying buyers and booking site visits', I: Home },
      { t: 'Online stores following up abandoned carts', I: ShoppingCart },
      { t: 'Coaching institutes qualifying student enquiries', I: GraduationCap },
      { t: 'Gyms and studios booking trial sessions', I: Dumbbell },
      { t: 'Car dealers booking test drives', I: Car },
    ],
  },
  {
    id: 'bcon', brand: 'BCON', logo: '/syndicate/logos/bcon.png', site: 'bconclub.com',
    meta: 'Intelligent marketing systems. Powered by AI and human creativity.',
    title: 'AI-first marketing studio', kind: 'Marketing', sector: 'Marketing and business apps',
    customers: 'Consumer brands, film and entertainment, retail and growing businesses',
    model: 'Project fees and monthly retainers', earns: 'Projects and retainers',
    uses: [
      { t: 'AI ad films for consumer brands', I: Clapperboard },
      { t: 'Product launch campaigns', I: Rocket },
      { t: 'Brand management and social content', I: Megaphone },
      { t: 'Lead systems and business apps', I: Layers },
    ],
  },
  {
    id: 'bybo', brand: 'BYBO', logo: '/brand/bybo-mark.svg', site: 'bybo.in',
    meta: 'BYBO builds systems that handle recurring work, connect your tools and bring the right decisions back to people.',
    title: 'AI systems and digital studio', kind: 'AI services', sector: 'AI and web services, Bengaluru',
    customers: 'Growing Indian businesses across clinics, real estate, retail, food and services',
    model: 'Project fees, monthly plans and studio subscriptions', earns: 'Projects and subscriptions',
    uses: [
      { t: 'AI systems that take repeat work off a team', I: Workflow },
      { t: 'Websites for clinics, real estate and retail', I: Globe },
      { t: 'Mobile apps for customers and staff', I: Smartphone },
      { t: 'Brand films and short videos', I: Film },
    ],
    note: 'BYBO runs BYBO Syndicate',
  },
  {
    // ZERAW's site has no meta description or logo file: `meta` is its own hero line, and its mark is the word itself.
    id: 'zeraw', brand: 'ZERAW', mark: 'ZERAW', site: 'zeraw.bconclub.com',
    meta: 'Z1 is an autonomous handler for heavy work. It hauls, follows and scouts, at any size.',
    title: 'Autonomous machines for heavy work', kind: 'Robotics', sector: 'Robotics, India',
    customers: 'Yards, factories, building sites, solar parks and farms that move heavy material by hand today',
    model: 'Not stated yet', earns: 'Not stated yet',
    revenue: 'Pre-revenue', equityOnly: true,
    stage: 'Concept stage. No machine has been built or tested yet; sizes are design targets.',
    uses: [
      { t: 'Yards', I: Container },
      { t: 'Factories', I: Factory },
      { t: 'Building sites', I: HardHat },
      { t: 'Solar parks', I: Sun },
      { t: 'Farms', I: Tractor },
    ],
  },
];

export const ON_REQUEST = 'After approval';
