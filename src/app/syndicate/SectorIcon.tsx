import { Bot, Building2, CookingPot, HeartPulse, Megaphone, MonitorSmartphone, ShoppingBag, Truck, type LucideIcon } from 'lucide-react';
import type { ArtName } from './Art';

/** One icon per kind of business, so no two listings share one. */
const ICONS: Partial<Record<ArtName, LucideIcon>> = { food: CookingPot, ai: Bot, beauty: ShoppingBag, property: Building2, health: HeartPulse, logistics: Truck, marketing: Megaphone, studio: MonitorSmartphone };

export function SectorIcon({ name }: { name: ArtName }) {
  const I = ICONS[name];
  return I ? <span className="syn-ico"><I aria-hidden strokeWidth={1.9} /></span> : null;
}
