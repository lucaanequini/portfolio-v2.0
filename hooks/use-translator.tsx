'use client'

import { createContext, useContext, useRef } from 'react'
import { createStore, useStore, type StoreApi } from 'zustand'

import { copy, type Language } from '@/constants/content'

type LanguageStore = {
    language: Language
    toggle: () => void
}

// Each language has its own address ("/" in Portuguese, "/en" in English) so search engines and AI crawlers
// index both. The page starts in the language of its address; switching still happens in place, and the
// address follows so a reload or a shared link opens in the same language.
const createLanguageStore = (language: Language) =>
    createStore<LanguageStore>()((set) => ({
        language,
        toggle: () =>
            set((state) => {
                const next = state.language === 'pt' ? 'en' : 'pt'
                const path = next === 'en' ? '/en' : '/'
                window.history.replaceState(window.history.state, '', `${path}${window.location.hash}`)
                return { language: next }
            }),
    }))

const LanguageContext = createContext<StoreApi<LanguageStore> | null>(null)

export function TranslatorProvider({ language, children }: { language: Language; children: React.ReactNode }) {
    const store = useRef<StoreApi<LanguageStore>>()
    if (!store.current) store.current = createLanguageStore(language)
    return <LanguageContext.Provider value={store.current}>{children}</LanguageContext.Provider>
}

const useLanguageStore = () => {
    const store = useContext(LanguageContext)
    if (!store) throw new Error('useTranslator must be used inside TranslatorProvider')
    return store
}

export function useTranslator(): LanguageStore
export function useTranslator<T>(selector: (state: LanguageStore) => T): T
export function useTranslator<T>(selector?: (state: LanguageStore) => T) {
    return useStore(useLanguageStore(), selector ?? ((state) => state as unknown as T))
}

export const useCopy = () => copy[useTranslator((state) => state.language)]
