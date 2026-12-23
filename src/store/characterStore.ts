import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CharacterConfig, EditorCategory, LayerSlot } from '../types/character';

interface CharacterState {
  activeCategory: EditorCategory;
  current: CharacterConfig;
  savedCharacters: CharacterConfig[];
  setCategory: (category: EditorCategory) => void;
  setLayer: (slot: LayerSlot, assetId?: string) => void;
  setSkinTone: (skinTone: string) => void;
  saveToGallery: (name?: string) => void;
  loadCharacter: (id: string) => void;
  deleteCharacter: (id: string) => void;
}

const createDefaultCharacter = (): CharacterConfig => ({
  id: 'draft-1',
  name: 'Untitled Angel',
  skinTone: '#fde6d8',
  layers: {
    body: 'body-chibi-base',
    face: 'face-soft',
    eyes: 'eyes-sparkle',
    backHair: 'hair-back-bob',
    frontHair: 'hair-front-bangs',
    top: 'top-hoodie',
  },
  updatedAt: Date.now(),
});

export const useCharacterStore = create<CharacterState>()(
  persist(
    (set, get) => ({
      activeCategory: 'face',
      current: createDefaultCharacter(),
      savedCharacters: [],
      setCategory: (activeCategory) => set({ activeCategory }),
      setLayer: (slot, assetId) =>
        set((state) => {
          const nextLayers = { ...state.current.layers };
          if (assetId) nextLayers[slot] = assetId;
          else delete nextLayers[slot];
          return {
            current: { ...state.current, layers: nextLayers, updatedAt: Date.now() },
          };
        }),
      setSkinTone: (skinTone) =>
        set((state) => ({
          current: { ...state.current, skinTone, updatedAt: Date.now() },
        })),
      saveToGallery: (name) => {
        const curr = get().current;
        const entry: CharacterConfig = {
          ...curr,
          id: curr.id.startsWith('draft-') ? `char-${Date.now()}` : curr.id,
          name: name?.trim() || curr.name,
          updatedAt: Date.now(),
        };
        set((state) => {
          const exists = state.savedCharacters.some((c) => c.id === entry.id);
          return {
            current: entry,
            savedCharacters: exists
              ? state.savedCharacters.map((c) => (c.id === entry.id ? entry : c))
              : [entry, ...state.savedCharacters],
          };
        });
      },
      loadCharacter: (id) => {
        const found = get().savedCharacters.find((c) => c.id === id);
        if (found) set({ current: { ...found } });
      },
      deleteCharacter: (id) =>
        set((state) => ({
          savedCharacters: state.savedCharacters.filter((c) => c.id !== id),
        })),
    }),
    { name: 'angel-baker-state-v1' }
  )
);