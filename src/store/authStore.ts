import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  isVerified?: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  loading: false,
  setAuth: (user, token) => set({ user, token, loading: false }),
  logout: () => set({ user: null, token: null, loading: false }),
  updateUser: (userData) => set((state) => ({ user: state.user ? { ...state.user, ...userData } : null })),
}));