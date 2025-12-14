import { create } from 'zustand';
import { AudioGeneration } from './musicStore';

interface User {
  id: string;
  name: string;
  username: string;
  remaining_credits: number;
  total_credits: number;
  music_generations: AudioGeneration[];
}

interface UserState {
  user: User | null;
  current_user_id: string | null;
  setCurrentUserId: (id: string) => void;
  setUser: (user: User) => void;
  setUserGenerations: (generation: AudioGeneration) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  current_user_id: null,
  setUser: (user) => set({ user }),
  setUserGenerations: (generation: AudioGeneration) =>
    set((state) => {
      if (!state.user) {
        return state; // Do nothing if there's no user
      }
      const newGenerations = [...state.user.music_generations, generation];
      const newCredits = state.user.remaining_credits - 100; // Assuming 100 credits per generation

      return {
        user: { ...state.user, music_generations: newGenerations, remaining_credits: newCredits < 0 ? 0 : newCredits },
      };
    }),
  setCurrentUserId: (id: string) => set({ current_user_id: id }),
  clearUser: () => set({ user: null, current_user_id: null})
}));
