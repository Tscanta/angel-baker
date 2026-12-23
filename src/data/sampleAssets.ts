import type { AssetItem, LayerSlot } from '../types/character';

export const DEFAULT_LAYER_ORDER: LayerSlot[] = [
  'background',
  'body',
  'backHair',
  'face',
  'eyebrows',
  'eyes',
  'mouth',
  'shoes',
  'bottom',
  'top',
  'dress',
  'frontHair',
  'accessory',
];

const svgPlaceholder = (label: string, accent: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <rect x="136" y="390" width="240" height="72" rx="12" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-dasharray="8 6"/>
      <text x="256" y="432" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#1f2937">${label}</text>
    </svg>`
  )}`;

export const SAMPLE_ASSETS: AssetItem[] = [
  {
    id: 'body-chibi-base',
    name: 'Chibi Base (Placeholder)',
    slot: 'body',
    category: 'face',
    src: svgPlaceholder('BODY BASE', '#6366f1'),
    isPlaceholder: true,
  },
  {
    id: 'face-soft',
    name: 'Soft Face (Placeholder)',
    slot: 'face',
    category: 'face',
    src: svgPlaceholder('FACE', '#ec4899'),
    isPlaceholder: true,
  },
  {
    id: 'eyes-sparkle',
    name: 'Sparkle Eyes (Placeholder)',
    slot: 'eyes',
    category: 'face',
    src: svgPlaceholder('EYES', '#0ea5e9'),
    isPlaceholder: true,
  },
  {
    id: 'hair-back-bob',
    name: 'Back Bob (Placeholder)',
    slot: 'backHair',
    category: 'hair',
    src: svgPlaceholder('BACK HAIR', '#8b5cf6'),
    isPlaceholder: true,
  },
  {
    id: 'hair-front-bangs',
    name: 'Wispy Bangs (Placeholder)',
    slot: 'frontHair',
    category: 'hair',
    src: svgPlaceholder('FRONT HAIR', '#8b5cf6'),
    isPlaceholder: true,
  },
  {
    id: 'top-hoodie',
    name: 'Oversized Hoodie (Placeholder)',
    slot: 'top',
    category: 'clothing',
    src: svgPlaceholder('TOP', '#f59e0b'),
    isPlaceholder: true,
  },
  {
    id: 'acc-ribbon',
    name: 'Hair Ribbon (Placeholder)',
    slot: 'accessory',
    category: 'accessories',
    src: svgPlaceholder('ACCESSORY', '#10b981'),
    isPlaceholder: true,
  },
];