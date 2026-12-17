import type { Metadata } from 'next';
import './syndicate.css';

const TITLE = 'BYBO Syndicate: invest directly in growing Indian businesses';
const DESCRIPTION = 'Reviewed investment opportunities in AI, technology and consumer brands. Choose recurring payments or equity. Apply to invest.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://syndicate.bybo.in' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://syndicate.bybo.in', siteName: 'BYBO Syndicate', type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function SyndicateLayout({ children }: { children: React.ReactNode }) {
  return <div className="syn">{children}</div>;
}
