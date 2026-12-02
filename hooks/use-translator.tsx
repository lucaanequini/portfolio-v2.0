import { create } from 'zustand'

import { copy, type Language } from '@/constants/content'

type LanguageStore = {
    language: Language
    toggle: () => void
}

export const useTranslator = create<LanguageStore>((set) => ({
    language: 'pt',
    toggle: () => set((state) => ({ language: state.language === 'pt' ? 'en' : 'pt' })),
}))

export const useCopy = () => copy[useTranslator((state) => state.language)]
