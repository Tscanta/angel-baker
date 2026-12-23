import React from 'react';
import { SAMPLE_ASSETS } from '../data/sampleAssets';
import { useCharacterStore } from '../store/characterStore';
import { CharacterRenderer } from '../components/character/CharacterRenderer';
import type { EditorCategory } from '../types/character';

const CATEGORIES: { id: EditorCategory; label: string }[] = [
  { id: 'face', label: 'Face' },
  { id: 'hair', label: 'Hair' },
  { id: 'clothing', label: 'Clothing' },
  { id: 'accessories', label: 'Accessories' },
];

export const CharacterEditor: React.FC = () => {
  const { activeCategory, current, setCategory, setLayer, saveToGallery } = useCharacterStore();
  const visibleItems = SAMPLE_ASSETS.filter((item) => item.category === activeCategory);

  return (
    <main className="grid h-full overflow-y-auto grid-cols-1 gap-4 p-4 lg:grid-cols-[200px_1fr_320px]">
      {/* Left: Category tabs */}
      <aside className="flex flex-row gap-2 lg:flex-col">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`rounded-xl px-4 py-2.5 text-left text-sm font-medium transition ${
              activeCategory === cat.id
                ? 'bg-neutral-900 text-white'
                : 'bg-neutral-100 text-neutral-800 hover:bg-neutral-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </aside>

      {/* Center: Persistent live preview */}
      <section className="flex flex-col items-center justify-center rounded-2xl bg-neutral-50 p-6">
        <CharacterRenderer config={current} />
        <div className="mt-4 flex items-center gap-3">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">
            Placeholder layers active
          </span>
          <button
            onClick={() => saveToGallery()}
            className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
          >
            Save to Gallery
          </button>
        </div>
      </section>

      {/* Right: Item choices */}
      <section className="rounded-2xl border border-black/10 p-4">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
          {activeCategory}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {visibleItems.map((item) => {
            const selected = current.layers[item.slot] === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setLayer(item.slot, selected ? undefined : item.id)}
                className={`rounded-xl border p-2 text-left text-xs transition ${
                  selected ? 'border-neutral-900 bg-neutral-100' : 'border-black/10 hover:border-black/30'
                }`}
              >
                <img src={item.src} alt={item.name} className="mb-1.5 aspect-square w-full object-contain" />
                <div className="font-medium text-neutral-900">{item.name}</div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
};