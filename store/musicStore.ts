import { create } from 'zustand';

export type GenerationStatus = 'pending' | 'generating' | 'completed' | 'failed';

// Define the shape of a single generation of audio
export interface AudioFile {
  id: string;
  name: string;
  prompt: string;
  photo_url: string;
  version: string;
  audio_url: string;
}

export interface AudioGeneration {
  id: string;
  name: string;
  prompt: string;
  status: GenerationStatus;
  progress?: number;
  user_id?: string | null;
  audio_files?: AudioFile[] | [];
}

// Define the shape of the store's state and actions
interface AudioGenerationState {
  generations: AudioGeneration[];
  addGeneration: (generation: AudioGeneration) => void;
  updateGeneration: (id: string, updates: Partial<AudioGeneration>) => void;
  removeGeneration: (id: string) => void;
}

export const useAudioGenerationStore = create<AudioGenerationState>((set) => ({
  generations: [],
  addGeneration: (generation) => set((state) => ({ generations: [generation, ...state.generations] })),
  updateGeneration: (id, updates) => set((state) => ({
    generations: state.generations.map((gen) => (gen.id === id ? { ...gen, ...updates } : gen))
  })),
  removeGeneration: (id) => set((state) => ({
    generations: state.generations.filter((gen) => gen.id !== id),
  })),
}));
