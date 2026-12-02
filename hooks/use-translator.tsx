'use client'

import { createContext, useContext, useRef } from 'react'
import { createStore, useStore, type StoreApi } from 'zustand'

export type Language = 'pt-br' | 'en'

type LanguagesType = {
    language: Language
    onChange: (current: Language) => void
}

// Each language has its own URL ("/" in Portuguese, "/en" in English), so
// search engines and AI crawlers can index both versions. Switching language
// navigates to the other page instead of only swapping text on the client.
const createTranslatorStore = (language: Language) =>
    createStore<LanguagesType>()(() => ({
        language,
        onChange: (current) => {
            const target = current === 'en' ? '/' : '/en'
            window.location.assign(`${target}${window.location.hash}`)
        },
    }))

const TranslatorContext = createContext<StoreApi<LanguagesType> | null>(null)

export const TranslatorProvider = ({
    language,
    children,
}: {
    language: Language
    children: React.ReactNode
}) => {
    const storeRef = useRef<StoreApi<LanguagesType>>()
    if (!storeRef.current) {
        storeRef.current = createTranslatorStore(language)
    }
    return (
        <TranslatorContext.Provider value={storeRef.current}>
            {children}
        </TranslatorContext.Provider>
    )
}

export function useTranslator<T>(selector: (state: LanguagesType) => T): T {
    const store = useContext(TranslatorContext)
    if (!store) {
        throw new Error('useTranslator must be used inside TranslatorProvider')
    }
    return useStore(store, selector)
}
