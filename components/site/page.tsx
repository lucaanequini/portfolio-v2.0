import type { Language } from '@/constants/content'
import { TranslatorProvider } from '@/hooks/use-translator'
import { Nav } from '@/components/site/nav'
import { Hero } from '@/components/site/hero'
import { Work } from '@/components/site/work'
import { Services } from '@/components/site/services'
import { About } from '@/components/site/about'
import { Path } from '@/components/site/path'
import { Contact } from '@/components/site/contact'
import { RevealObserver } from '@/components/site/reveal-observer'
import { PointerFX } from '@/components/site/pointer-fx'

// The whole page, served at "/" in Portuguese and at "/en" in English
export function SitePage({ language }: { language: Language }) {
  return (
    <TranslatorProvider language={language}>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Services />
        <About />
        <Path />
        <Contact />
      </main>
      <RevealObserver />
      <PointerFX />
    </TranslatorProvider>
  )
}
