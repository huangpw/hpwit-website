import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Locale = 'zh-CN' | 'zh-TW' | 'en';
export type Theme = 'system' | 'light' | 'dark';

interface AppState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  copiedField: 'email' | 'wechat' | null;
  setCopiedField: (field: 'email' | 'wechat' | null) => void;
}

const normalizeLocale = (value: unknown): Locale => {
  if (value === 'zh-TW' || value === 'en' || value === 'zh-CN') return value;
  return 'zh-CN';
};

const normalizeTheme = (value: unknown): Theme => {
  if (value === 'system' || value === 'light' || value === 'dark') return value;
  return 'system';
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      locale: 'zh-CN',
      setLocale: (locale) => set({ locale }),
      theme: 'system',
      setTheme: (theme) => set({ theme }),
      mobileMenuOpen: false,
      setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
      toggleMobileMenu: () =>
        set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),
      copiedField: null,
      setCopiedField: (field) => set({ copiedField: field }),
    }),
    {
      name: 'hpwit-studio-storage',
      version: 2,
      partialize: (state) => ({ locale: state.locale, theme: state.theme }),
      migrate: (persistedState, version) => {
        const persisted = (persistedState ?? {}) as Partial<AppState>;
        return {
          locale: normalizeLocale(persisted.locale),
          theme: version < 2 ? 'system' : normalizeTheme(persisted.theme),
        };
      },
      merge: (persistedState, currentState) => {
        const persisted = (persistedState ?? {}) as Partial<AppState>;
        return {
          ...currentState,
          ...persisted,
          locale: normalizeLocale(persisted.locale),
          theme: normalizeTheme(persisted.theme),
        };
      },
    }
  )
);
