import React from 'react';
import { DEFAULT_LAYER_ORDER, SAMPLE_ASSETS } from '../../data/sampleAssets';
import type { CharacterConfig } from '../../types/character';

interface Props {
  config: CharacterConfig;
  className?: string;
}

export const CharacterRenderer: React.FC<Props> = ({ config, className = '' }) => {
  const byId = new Map(SAMPLE_ASSETS.map((a) => [a.id, a]));

  return (
    <div
      className={`relative aspect-square w-full max-w-[480px] overflow-hidden rounded-2xl border border-black/10 ${className}`}
      style={{ backgroundColor: config.skinTone }}
    >
      {DEFAULT_LAYER_ORDER.map((slot, idx) => {
        const assetId = config.layers[slot];
        if (!assetId) return null;
        const item = byId.get(assetId);
        if (!item) return null;

        return (
          <img
            key={`${slot}-${item.id}`}
            src={item.src}
            alt={item.name}
            draggable={false}
            style={{ zIndex: item.zIndexOverride ?? idx + 1 }}
            className="pointer-events-none absolute inset-0 h-full w-full object-contain select-none"
          />
        );
      })}
    </div>
  );
};