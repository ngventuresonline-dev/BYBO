import type { Metadata } from 'next';
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './syndicate.css';

const display = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--syn-display' });
const sans = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--syn-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--syn-mono' });

const TITLE = 'BYBO Syndicate: an investor pool for India’s AI decade';
const DESCRIPTION = 'An invite-only pool of investors backing AI-native companies, tech-enabled businesses and frontier tech. Curated deal flow and private demo days. Apply to join.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://syndicate.bybo.in' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://syndicate.bybo.in', siteName: 'BYBO Syndicate', type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function SyndicateLayout({ children }: { children: React.ReactNode }) {
  return <div className={`syn ${display.variable} ${sans.variable} ${mono.variable}`}>{children}</div>;
}
