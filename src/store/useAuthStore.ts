import { create } from 'zustand';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  loading: false,
  error: null,

  signUp: async (name, email, password) => {
    set({ loading: true, error: null });
    try {
      // TODO: replace with real API call
      await new Promise((resolve) => setTimeout(resolve, 800));
      const user: AuthUser = { id: '1', name, email };
      const token = 'dev-token';
      set({ user, token, loading: false, error: null });
    } catch (err) {
      set({
        loading: false,
        error: err instanceof Error ? err.message : 'Sign up failed',
      });
    }
  },

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      const user: AuthUser = { id: '1', name: 'User', email };
      set({ user, token: 'dev-token', loading: false, error: null });
    } catch (err) {
      set({
        loading: false,
        error: err instanceof Error ? err.message : 'Login failed',
      });
    }
  },

  logout: () => set({ user: null, token: null, error: null }),

  clearError: () => set({ error: null }),
}));
