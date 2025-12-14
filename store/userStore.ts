import { create } from 'zustand';
import { AudioGeneration } from './musicStore';

interface User {
  id: string;
  name: string;
  username: string;
  used_credits: number;
  total_credits: number;
  music_generations: AudioGeneration[];
}

interface UserState {
  user: User | null;
  current_user_id: string | null;
  setCurrentUserId: (id: string) => void;
  setUser: (user: User) => void;
  setUserGenerations: (generations: AudioGeneration) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  current_user_id: null,
  setUser: (user) => set({ user }),
  setUserGenerations: (generations: AudioGeneration) => set((state) => ({ user: { ...state.user!, music_generations: [...state.user!.music_generations, generations] } })),
  setCurrentUserId: (id: string) => set({ current_user_id: id }),
  clearUser: () => set({ user: null, current_user_id: null})
}));
