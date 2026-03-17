import { create } from 'zustand'

interface AppState {
    theme: 'light' | 'dark'
    toggleTheme: () => void
    language: string
    setLanguage: (lang: string) => void
}

export const useAppStore = create<AppState>((set) => ({
    theme: 'dark',
    toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
    language: 'es',
    setLanguage: (language: string) => set({ language }),
}))
