'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Code2 } from 'lucide-react'

import { projects } from '@/constants/content'
import { useCopy, useTranslator } from '@/hooks/use-translator'
import { gsap, useGSAP } from '@/components/site/gsap'

// 0 before `from`, 1 after `to`, linear between. Scroll-linked values go through functions on purpose:
// Framer's accelerated range mapping played these backwards when tied to a scroll timeline
const ramp = (value: number, from: number, to: number) => Math.min(Math.max((value - from) / (to - from), 0), 1)

// Positions are a share of the card's box; depth sets parallax and how far each flies on scroll
// Each tile is a shot of a shipped project, matched to `projects` by index
const tiles = [
    { x: -30, y: 4, depth: 1.2, rotate: -10 },
    { x: -22, y: 60, depth: 0.7, rotate: 7 },
    { x: 64, y: -12, depth: 0.9, rotate: 8 },
    { x: 62, y: 60, depth: 1.4, rotate: -6 },
    { x: 26, y: 88, depth: 1, rotate: -4 },
] as const

type TileProps =(typeof tiles)[number] & {
    image: string
    index: number
    pointerX: MotionValue<number>
    pointerY: MotionValue<number>
    progress: MotionValue<number>
}

function Tile({ image, x, y, depth, rotate, index, pointerX, pointerY, progress }: TileProps) {
    const transform = useTransform([pointerX, pointerY, progress], ([px, py, p]: number[]) => {
        const away = Math.min(p / 0.4, 1)
        return `translate3d(${px * depth * 46 + (x < 40 ? -1 : 1) * away * depth * 260}px, ${py * depth * 46 - away * depth * 420}px, 0) rotate(${rotate + away * rotate * 2}deg)`
    })
    const opacity = useTransform(progress, (p) => 1 - ramp(p, 0.05, 0.35))

    return (
        <motion.div className="tile" style={{ left: `${x}%`, top: `${y}%`, transform, opacity, '--i': index } as never}>
            <div className="tile-float">
                <div className="tile-face">
                    <Image src={image} alt="" fill sizes="160px" />
                </div>
            </div>
        </motion.div>
    )
}

export function Hero() {
    const t = useCopy().hero
    const w = useCopy().work
    const section = useRef<HTMLElement>(null)
    const box = useRef<HTMLDivElement>(null)
    const card = useRef<HTMLDivElement>(null)
    const slot = useRef<HTMLSpanElement>(null)
    // How far the card travels and how small it gets to land in the title's tile slot, measured once per resize
    const path = useRef<{ x: number; y: number; scale: number } | null>(null)
    const reduce = useReducedMotion()
    const language = useTranslator((state) => state.language)
    const cycle = useRef<HTMLSpanElement>(null)

    // The lead's first word scrambles through the layers of a product, holding each for a beat
    useGSAP(() => {
        if (reduce || !cycle.current) return
        const timeline = gsap.timeline({ repeat: -1, delay: 2.6 })
        ;[...t.cycle.slice(1), t.cycle[0]].forEach((word) => {
            timeline.to(cycle.current, { duration: 0.9, scrambleText: { text: word, chars: 'abcdefghijklmnopqrstuvwxyz', speed: 0.5 }, ease: 'none' }).to({}, { duration: 2.2 })
        })
    }, { dependencies: [reduce, language] })

    const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })

    const place = (value: number) => {
        if (reduce || !card.current || !path.current) return
        const t = ramp(value, 0.05, 0.6)
        const e = t * t * (3 - 2 * t)
        const { x, y, scale } = path.current
        card.current.style.transform = `translate3d(${(x * e).toFixed(1)}px, ${(y * e).toFixed(1)}px, 0) scale(${(1 + (scale - 1) * e).toFixed(4)}) rotate(${(-8 * e).toFixed(2)}deg)`
    }

    useEffect(() => {
        const measure = () => {
            const from = box.current?.getBoundingClientRect()
            const to = slot.current?.getBoundingClientRect()
            if (!from || !to) return
            path.current = {
                x: to.left + to.width / 2 - (from.left + from.width / 2),
                y: to.top + to.height / 2 - (from.top + from.height / 2),
                scale: to.width / from.width,
            }
            place(scrollYProgress.get())
        }
        measure()
        // The title's size depends on the display face, so measure again once it has loaded
        document.fonts?.ready.then(measure)
        window.addEventListener('resize', measure)
        return () => window.removeEventListener('resize', measure)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [reduce])

    // The card shrinks into the tile between "O que eu" and "construí" while the title gathers round it
    useMotionValueEvent(scrollYProgress, 'change', place)

    // Pointer parallax, sprung so the tiles drift instead of snapping to the cursor
    const rawX = useMotionValue(0)
    const rawY = useMotionValue(0)
    const pointerX = useSpring(rawX, { stiffness: 70, damping: 18 })
    const pointerY = useSpring(rawY, { stiffness: 70, damping: 18 })

    useEffect(() => {
        if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
        const onMove = (event: PointerEvent) => {
            rawX.set(event.clientX / window.innerWidth - 0.5)
            rawY.set(event.clientY / window.innerHeight - 0.5)
        }
        window.addEventListener('pointermove', onMove)
        return () => window.removeEventListener('pointermove', onMove)
    }, [reduce, rawX, rawY])

    const fade = useTransform(scrollYProgress, (p) => 1 - ramp(p, 0, 0.16))
    const fadeVisibility = useTransform(fade, (value) => (value < 0.02 ? 'hidden' : 'visible'))
    const lift = useTransform(scrollYProgress, (p) => `translateY(${-72 * ramp(p, 0, 0.16)}px)`)
    const sink = useTransform(scrollYProgress, (p) => `translateY(${60 * ramp(p, 0, 0.3)}%)`)
    const titleOpacity = useTransform(scrollYProgress, (p) => ramp(p, 0.42, 0.62))
    const titleRise = useTransform(scrollYProgress, (p) => `translateY(${0.4 - 0.4 * ramp(p, 0.42, 0.62)}em)`)

    const still = reduce ?? false
    const letters = t.name.split('')
    const word = still ? undefined : { opacity: titleOpacity, transform: titleRise }

    return (
        <section className="hero" id="inicio" ref={section}>
            <div className="hero-stage">
                <motion.div className="hero-copy" style={still ? undefined : { opacity: fade, transform: lift, visibility: fadeVisibility }}>
                    <p className="hero-lead">
                        <span>{t.lead1}</span>{' '}
                        <span>
                            <span className="sr-only">{t.lead2}</span>
                            <span aria-hidden><span className="hero-cycle" key={language} ref={cycle}>{t.cycle[0]}</span>{t.lead2Rest}</span>
                        </span>
                    </p>
                    <div className="hero-actions">
                        <a className="pill pill-accent" href="#contato">
                            <span className="pill-avatar"><Image src="/portrait-face.jpg" alt="" width={36} height={36} /></span>
                            {t.talk}
                            <ArrowUpRight size={18} aria-hidden />
                        </a>
                        <a className="pill pill-ghost" href="#trabalho">{t.action} <ArrowDown size={18} aria-hidden /></a>
                    </div>
                </motion.div>

                {/* Where the hero ends: the Work section's title, its tile left empty for the card to land in */}
                <h2 className="section-title work-title hero-title" aria-label={w.title}>
                    <motion.span aria-hidden style={word}>{w.title1}</motion.span>
                    <span className="hero-slot" aria-hidden ref={slot} />
                    <motion.span aria-hidden style={word}>{w.title2}</motion.span>
                </h2>

                <div className="hero-tiles" aria-hidden ref={box}>
                    <div className="hero-card" ref={card}>
                        <span className="word-tile word-tile-icon"><span><Code2 /></span></span>
                    </div>
                    {tiles.map((tile, index) => (
                        <Tile key={projects[index].name} {...tile} image={projects[index].screens[0].desktop ?? projects[index].screens[0].phone} index={index} pointerX={pointerX} pointerY={pointerY} progress={scrollYProgress} />
                    ))}
                </div>

                <motion.h1 className="hero-name" aria-label={t.name} style={still ? undefined : { transform: sink, opacity: fade, visibility: fadeVisibility }}>
                    {letters.map((char, index) => (
                        <span key={index} aria-hidden style={{ '--i': index } as React.CSSProperties}>{char === ' ' ? '\u00a0' : char}</span>
                    ))}
                </motion.h1>
            </div>
        </section>
    )
}
