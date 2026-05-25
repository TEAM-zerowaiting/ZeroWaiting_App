// store/authStore.ts
import { create } from 'zustand';

interface AuthState {
  signState: boolean;
  setSignState: (state: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  signState: false,
  setSignState: (state) => set({ signState: state }),
}));