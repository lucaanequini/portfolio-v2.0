'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, ScrambleTextPlugin)

export { gsap, useGSAP }

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Splits the text of the element it is given into chars or lines and lifts them in, fading, once it scrolls into view.
// No masks: the display lines are set tighter than their descenders, so a mask would clip them
// autoSplit re-splits on resize and font load, and the tween returned from onSplit is carried over to the new split
// `key` re-splits when the text changes (a language switch); give the element the same React key so it remounts with the new text
export function useSplitReveal<T extends HTMLElement>(by: 'chars' | 'lines', key?: string) {
    const ref = useRef<T>(null)
    useGSAP(() => {
        if (!ref.current || reducedMotion()) return
        SplitText.create(ref.current, {
            type: by === 'chars' ? 'words,chars' : 'lines',
            autoSplit: true,
            onSplit: (self) => gsap.from(self[by], {
                yPercent: by === 'chars' ? 70 : 40,
                opacity: 0,
                duration: by === 'chars' ? 0.9 : 1.1,
                ease: 'expo.out',
                stagger: by === 'chars' ? 0.028 : 0.09,
                scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
            }),
        })
    }, { scope: ref, dependencies: [key] })
    return ref
}
