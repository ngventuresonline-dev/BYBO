import { BrainCircuit, Building2, CookingPot, HeartPulse, ShoppingBag, Truck, type LucideIcon } from 'lucide-react';
import type { ArtName } from './Art';

const ICONS: Partial<Record<ArtName, LucideIcon>> = { food: CookingPot, ai: BrainCircuit, beauty: ShoppingBag, property: Building2, health: HeartPulse, logistics: Truck };

export function SectorIcon({ name }: { name: ArtName }) {
  const I = ICONS[name];
  return I ? <span className="syn-ico"><I aria-hidden strokeWidth={1.9} /></span> : null;
}
