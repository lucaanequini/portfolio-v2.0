import { Nav } from '@/components/site/nav'
import { Hero } from '@/components/site/hero'
import { Work } from '@/components/site/work'
import { About } from '@/components/site/about'
import { Path } from '@/components/site/path'
import { Contact } from '@/components/site/contact'
import { RevealObserver } from '@/components/site/reveal-observer'
import { PointerFX } from '@/components/site/pointer-fx'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <About />
        <Path />
        <Contact />
      </main>
      <RevealObserver />
      <PointerFX />
    </>
  )
}
