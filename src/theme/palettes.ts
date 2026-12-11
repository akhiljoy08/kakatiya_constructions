/*
 * Palette metadata for the navbar switcher dots — the actual colour values live in
 * src/index.css under :root[data-theme='…'] so Tailwind utilities re-theme via CSS vars.
 */
export type Palette = {
  id: 'porcelain' | 'gold' | 'emerald' | 'burgundy';
  name: string;
  /** Dot preview gradient: accent → ink */
  dotFrom: string;
  dotTo: string;
};

export const palettes: Palette[] = [
  { id: 'porcelain', name: 'Royal Porcelain', dotFrom: '#8BB8E8', dotTo: '#132339' },
  { id: 'gold', name: 'Imperial Gold', dotFrom: '#E5C97E', dotTo: '#241B0E' },
  { id: 'emerald', name: 'Emerald Darbar', dotFrom: '#8CCDB0', dotTo: '#0C231B' },
  { id: 'burgundy', name: 'Burgundy Crown', dotFrom: '#E8AEBB', dotTo: '#260F1A' },
];
