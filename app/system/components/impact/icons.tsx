import React from 'react';
import { Utensils, Droplets, Recycle, Lightbulb, ShoppingBag, School, type LucideIcon } from 'lucide-react';
import type { ImpactAreaId } from '../../impact/types';
import { getGuide } from '../../impact/knowledge';

export const AREA_ICONS: Record<ImpactAreaId, LucideIcon> = {
  'food-waste': Utensils,
  water: Droplets,
  'waste-sorting': Recycle,
  energy: Lightbulb,
  consumption: ShoppingBag,
  'green-school': School,
};

/** Rounded tile in the guide's colour with a line icon. */
export const AreaIcon: React.FC<{ id: ImpactAreaId; size?: 'sm' | 'md' | 'lg' }> = ({ id, size = 'md' }) => {
  const Icon = AREA_ICONS[id];
  const px = size === 'sm' ? 16 : size === 'lg' ? 26 : 20;
  return (
    <span className={`tb-il-tile tb-il-tile--${size}`} style={{ ['--tile' as string]: getGuide(id).accent }} aria-hidden="true">
      <Icon size={px} strokeWidth={2.2} />
    </span>
  );
};
