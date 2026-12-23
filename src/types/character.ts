export type LayerSlot =
  | 'background'
  | 'body'
  | 'backHair'
  | 'face'
  | 'eyebrows'
  | 'eyes'
  | 'mouth'
  | 'shoes'
  | 'bottom'
  | 'top'
  | 'dress'
  | 'frontHair'
  | 'accessory';

export type EditorCategory =
  | 'face'
  | 'hair'
  | 'clothing'
  | 'accessories';

export interface AssetItem {
  id: string;
  name: string;
  slot: LayerSlot;
  category: EditorCategory;
  src: string; // Temporary placeholder SVG/data URL or /assets/... path
  isPlaceholder?: boolean;
  zIndexOverride?: number;
}

export interface CharacterConfig {
  id: string;
  name: string;
  skinTone: string;
  layers: Partial<Record<LayerSlot, string>>; // Stores asset IDs, not image blobs
  updatedAt: number;
}