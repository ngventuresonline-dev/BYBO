import type { Metadata } from 'next';
import { IBM_Plex_Mono, Space_Grotesk } from 'next/font/google';
import './syndicate.css';

const sans = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--fc-sans' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--fc-mono' });

const TITLE = 'BYBO Syndicate: invest directly in growing Indian businesses';
const DESCRIPTION = 'A deal room of reviewed Indian businesses in AI, proptech and digital services. Choose recurring payments or equity, from ₹15 lakh. Apply to invest.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://syndicate.bybo.in' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://syndicate.bybo.in', siteName: 'BYBO Syndicate', type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function SyndicateLayout({ children }: { children: React.ReactNode }) {
  return <div className={`syn ${sans.variable} ${mono.variable}`}>{children}</div>;
}
