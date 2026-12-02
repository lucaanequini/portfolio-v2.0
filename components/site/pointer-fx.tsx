'use client'

import { useRef } from 'react'

import { gsap, reducedMotion, useGSAP } from '@/components/site/gsap'

// What pulls toward the cursor, and how hard: a share of the pointer's distance from the element's centre
const magnets = [
    { selector: '.contact-email', pull: 0.12 },
    { selector: '.pill, .nav-lang, .nav-mark', pull: 0.35 },
]

// Mouse only: a cursor of our own, pills that lean toward it, and project screens that tilt under it with a glare.
// The tilt sits on .case-rig and .card, never on a box that moves by the translate property: GSAP would overwrite it
// Everything is delegated from the document, so elements that mount later (a language switch, the menu) join in
export function PointerFX() {
    const dot = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        const cursor = dot.current
        if (!cursor || reducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
        document.documentElement.classList.add('has-cursor')

        const cursorX = gsap.quickTo(cursor, 'x', { duration: 0.18, ease: 'power3' })
        const cursorY = gsap.quickTo(cursor, 'y', { duration: 0.18, ease: 'power3' })

        // One pair of tweens per element, made the first time the pointer reaches it
        const pulls = new WeakMap<HTMLElement, (x: number, y: number) => void>()
        const pullOf = (element: HTMLElement) => {
            let pull = pulls.get(element)
            if (!pull) {
                gsap.set(element, { '--mx': '0px', '--my': '0px' })
                const x = gsap.quickTo(element, '--mx', { duration: 0.6, ease: 'elastic.out(1, 0.45)' })
                const y = gsap.quickTo(element, '--my', { duration: 0.6, ease: 'elastic.out(1, 0.45)' })
                pull = (dx: number, dy: number) => { x(dx); y(dy) }
                pulls.set(element, pull)
            }
            return pull
        }
        const tilts = new WeakMap<HTMLElement, (rx: number, ry: number) => void>()
        const tiltOf = (element: HTMLElement) => {
            let tilt = tilts.get(element)
            if (!tilt) {
                gsap.set(element, { transformPerspective: 1400 })
                const x = gsap.quickTo(element, 'rotationX', { duration: 0.8, ease: 'power3' })
                const y = gsap.quickTo(element, 'rotationY', { duration: 0.8, ease: 'power3' })
                tilt = (rx: number, ry: number) => { x(rx); y(ry) }
                tilts.set(element, tilt)
            }
            return tilt
        }

        let magnet: HTMLElement | null = null
        let screen: HTMLElement | null = null

        const onMove = (event: PointerEvent) => {
            cursorX(event.clientX)
            cursorY(event.clientY)
            const target = event.target instanceof Element ? event.target : null

            const nextMagnet = magnets.reduce<HTMLElement | null>((found, { selector }) => found ?? target?.closest<HTMLElement>(selector) ?? null, null)
            if (magnet && magnet !== nextMagnet) pullOf(magnet)(0, 0)
            magnet = nextMagnet
            if (magnet) {
                const box = magnet.getBoundingClientRect()
                const { pull } = magnets.find(({ selector }) => magnet!.matches(selector))!
                pullOf(magnet)((event.clientX - box.left - box.width / 2) * pull, (event.clientY - box.top - box.height / 2) * pull)
            }

            const nextScreen = target?.closest<HTMLElement>('.featured .case-rig, .card') ?? null
            if (screen && screen !== nextScreen) {
                tiltOf(screen)(0, 0)
                screen.style.setProperty('--glare', '0')
            }
            screen = nextScreen
            if (screen) {
                const box = screen.getBoundingClientRect()
                const nx = (event.clientX - box.left) / box.width
                const ny = (event.clientY - box.top) / box.height
                tiltOf(screen)((0.5 - ny) * 8, (nx - 0.5) * 10)
                screen.style.setProperty('--gx', `${(nx * 100).toFixed(1)}%`)
                screen.style.setProperty('--gy', `${(ny * 100).toFixed(1)}%`)
                screen.style.setProperty('--glare', '1')
            }

            cursor.dataset.state = screen ? 'screen' : target?.closest('a, button') ? 'link' : ''
        }
        const onLeave = () => { cursor.dataset.state = 'gone' }

        window.addEventListener('pointermove', onMove)
        document.documentElement.addEventListener('pointerleave', onLeave)
        return () => {
            window.removeEventListener('pointermove', onMove)
            document.documentElement.removeEventListener('pointerleave', onLeave)
            document.documentElement.classList.remove('has-cursor')
        }
    })

    // GSAP owns the outer element's transform (and clears its scale), so the swelling happens on the dot inside it
    return <div className="cursor" ref={dot} aria-hidden data-state="gone"><span /></div>
}
