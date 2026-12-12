import { create } from 'zustand';
import { changeLanguage } from '@/i18n';

export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';

export interface SettingsState {
  language: Language;
  theme: Theme;
  toggleLanguage: () => void;
  toggleTheme: () => void;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  language: 'en',
  theme: 'light',

  toggleLanguage: () => {
    const next: Language = get().language === 'en' ? 'ar' : 'en';
    changeLanguage(next);
    set({ language: next });
  },

  toggleTheme: () => set((s) => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),
}));
