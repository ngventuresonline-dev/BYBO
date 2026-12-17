import type { ArtName } from './Art';

export type Kind = 'recurring' | 'equity';
export type Deal = { kind: Kind; brand: string; sector: string; city: string; art: ArtName; use: string; main: [string, string]; min: string; round: string; extra: [string, string] };

/** Sample listings that show the format. Replace with real, approved deals and drop the sample labels. */
export const DEALS: Deal[] = [
  { kind: 'recurring', brand: 'Brand A', sector: 'Food & beverage', city: 'Bengaluru', art: 'food', use: 'Opening two new outlets', main: ['Monthly payout', 'Up to ₹15,000'], min: '₹15 lakh', round: '₹1.5 crore', extra: ['Term', '36 months'] },
  { kind: 'equity', brand: 'Brand B', sector: 'AI software', city: 'Bengaluru', art: 'ai', use: 'Product and sales team', main: ['Equity offered', '8%'], min: '₹25 lakh', round: '₹2 crore', extra: ['Stage', 'Seed'] },
  { kind: 'recurring', brand: 'Brand C', sector: 'Beauty retail', city: 'Hyderabad', art: 'beauty', use: 'Stock and store fit-out', main: ['Monthly payout', 'Up to ₹25,000'], min: '₹25 lakh', round: '₹2 crore', extra: ['Term', '48 months'] },
  { kind: 'equity', brand: 'Brand D', sector: 'Proptech', city: 'Mumbai', art: 'property', use: 'Expansion to three cities', main: ['Equity offered', '10%'], min: '₹25 lakh', round: '₹3 crore', extra: ['Stage', 'Pre-Series A'] },
  { kind: 'recurring', brand: 'Brand E', sector: 'Health & wellness', city: 'Pune', art: 'health', use: 'A second clinic', main: ['Monthly payout', 'Up to ₹15,000'], min: '₹15 lakh', round: '₹90 lakh', extra: ['Term', '36 months'] },
  { kind: 'equity', brand: 'Brand F', sector: 'Logistics tech', city: 'Delhi NCR', art: 'logistics', use: 'Warehouse automation', main: ['Equity offered', '6%'], min: '₹50 lakh', round: '₹4 crore', extra: ['Stage', 'Seed'] },
];

export const LABEL: Record<Kind, string> = { recurring: 'Recurring payments', equity: 'Equity deal' };
