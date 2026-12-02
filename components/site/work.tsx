'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Code2 } from 'lucide-react'

import { projects, type Project } from '@/constants/content'
import { useCopy, useTranslator } from '@/hooks/use-translator'
import { gsap, reducedMotion, useGSAP, useSplitReveal } from '@/components/site/gsap'

// Coarse copies laid over a screen and dropped one by one, so it "loads" from blocks to sharp the first time it shows.
// Widths must be in next's default imageSizes
const coarse = [64, 32, 16]

type ScreenProps = { src: string; alt: string; sizes: string; on: boolean; decode: boolean }

// Every screen of a device stays mounted and stacked, so the next one is a clean cut with the picture already loaded
function Screen({ src, alt, sizes, on, decode }: ScreenProps) {
    return (
        <div className="screen" data-on={on}>
            <Image src={src} alt={on ? alt : ''} fill sizes={sizes} />
            {decode && coarse.map((width, index) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={width} className="screen-coarse" src={`/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=50`} alt="" aria-hidden style={{ '--n': index } as React.CSSProperties} />
            ))}
        </div>
    )
}

// The iOS status bar: signal, wi-fi, battery
function StatusIcons() {
    return (
        <svg className="phone-icons" viewBox="0 0 64 12" aria-hidden>
            <rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="6" width="3" height="6" rx="1" />
            <rect x="10" y="3.5" width="3" height="8.5" rx="1" /><rect x="15" y="1" width="3" height="11" rx="1" />
            <path d="M29.5 3.4a9.5 9.5 0 0 1 12 0l-1.4 1.6a7.4 7.4 0 0 0-9.2 0zM32 6.2a5.6 5.6 0 0 1 7 0l-1.4 1.6a3.5 3.5 0 0 0-4.2 0zM34.4 9a1.8 1.8 0 0 1 2.2 0l-1.1 1.4z" />
            <rect x="45.5" y="0.5" width="15" height="11" rx="3" fill="none" stroke="currentColor" opacity="0.4" />
            <rect x="47" y="2" width="12" height="8" rx="1.8" /><rect x="61.6" y="4" width="1.6" height="4" rx="0.8" opacity="0.4" />
        </svg>
    )
}

type DevicesProps = { project: Project; desktop?: string; phone: string; alt: string; sizes: [string, string]; decode: boolean; phoneRef?: React.Ref<HTMLDivElement> }

// The window and the iPhone every project is shown in, main or card. Each holds all of the project's screens, stacked,
// and shows the pair asked for; a project with no desktop screens gets the phone alone
function Devices({ project, desktop, phone, alt, sizes, decode, phoneRef }: DevicesProps) {
    const desktops = Array.from(new Set(project.screens.flatMap((item) => item.desktop ?? [])))
    const phones = Array.from(new Set(project.screens.map((item) => item.phone)))

    return (
        <div className="case-rig" data-phone-only={desktops.length === 0}>
            <div className="case-devices">
                {desktops.length > 0 && <div className="browser">
                    <div className="browser-bar" aria-hidden>
                        <i /><i /><i />
                        {project.host && <span>{project.host}</span>}
                    </div>
                    <div className="browser-screen">
                        {desktops.map((src, index) => (
                            <Screen key={src} src={src} alt={alt} sizes={sizes[0]} on={src === desktop} decode={decode && index === 0} />
                        ))}
                    </div>
                </div>}
                <div className="phone" ref={phoneRef}>
                    <div className="phone-screen">
                        <div className="phone-status" aria-hidden><span>9:41</span><i /><StatusIcons /></div>
                        <div className="phone-view">
                            {phones.map((src, index) => (
                                <Screen key={src} src={src} alt={alt} sizes={sizes[1]} on={src === phone} decode={decode && index === 0} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

// A main project, given the room: its beats listed beside a window and a phone, and both play through on their own
function Featured({ project, flip, index }: { project: Project; flip: boolean; index: number }) {
    const t = useCopy().work
    const language = useTranslator((state) => state.language)
    const reduce = useReducedMotion()
    const root = useRef<HTMLElement>(null)
    const phone = useRef<HTMLDivElement>(null)
    const name = useSplitReveal<HTMLHeadingElement>('chars')

    // One beat per note, each with the screen it is about; the lit note and the devices move on together
    const notes = project.notes[language]
    const [beat, setBeat] = useState(0)
    const shot = project.screens[beat]
    // Set the first time it shows: the screens "load" from blocks to sharp then
    const [live, setLive] = useState(false)

    // Pages on while at least a third of it is on screen, and rests otherwise
    useEffect(() => {
        const element = root.current
        if (!element) return
        let timer: ReturnType<typeof setInterval> | undefined
        const observer = new IntersectionObserver(([entry]) => {
            clearInterval(timer)
            if (!entry.isIntersecting) return
            setLive(true)
            if (!reduce && notes.length > 1) timer = setInterval(() => setBeat((index) => (index + 1) % notes.length), 4200)
        }, { threshold: 0.35 })
        observer.observe(element)
        return () => { observer.disconnect(); clearInterval(timer) }
    }, [reduce, notes.length])

    // Most beats cut straight to the new screen; on a `turn` beat the phone goes edge-on, swaps out of sight and turns back
    const [face, setFace] = useState(shot.phone)
    useEffect(() => {
        const element = phone.current
        if (shot.phone === face) return
        if (!element || reduce || !shot.turn) return setFace(shot.phone)
        const out = element.animate(
            [{ transform: 'perspective(900px) rotateY(0deg)' }, { transform: 'perspective(900px) rotateY(90deg)' }],
            { duration: 200, easing: 'cubic-bezier(0.55, 0, 1, 0.45)', fill: 'forwards' },
        )
        out.onfinish = () => {
            setFace(shot.phone)
            element.animate(
                [{ transform: 'perspective(900px) rotateY(-90deg)' }, { transform: 'perspective(900px) rotateY(0deg)' }],
                { duration: 420, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
            )
            out.cancel()
        }
        return () => out.cancel()
    }, [shot.phone, shot.turn, face, reduce])

    // On first sight the window rises into place, the phone a beat behind, and the story follows line by line
    useGSAP(() => {
        if (reducedMotion()) return
        gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 75%', once: true } })
            .from('.browser', { y: 120, rotate: -3, opacity: 0, duration: 1.3, ease: 'expo.out' })
            .from('.phone', { y: 220, rotate: 7, opacity: 0, duration: 1.3, ease: 'expo.out' }, 0.18)
            .from('.featured-copy > :not(h3)', { y: 28, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }, 0.1)
        // The lights behind it travel slower than the page, so the panel reads as a window onto something deeper
        gsap.fromTo('.featured-bg', { yPercent: -12 }, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    }, { scope: root })

    const alt = `${t.screens} ${project.name}`
    const href = project.link ?? project.github

    return (
        <article className="featured" data-flip={flip} data-live={live} ref={root} style={{ '--tone': project.tone, '--glow': project.glow, '--i': index } as React.CSSProperties}>
            {/* Three soft lights in the product's colour drift over a dot grid */}
            <div className="featured-bg" aria-hidden><i /><i /><i /></div>
            <div className="featured-copy">
                <h3 className="case-name" ref={name}>{project.name}</h3>
                <p className="case-kind">{project.kind[language]} · {project.tools}</p>
                {/* Every beat on the page at once; the playing one is lit, its rule fills, and a click jumps to it */}
                <ol className="case-beats">
                    {notes.map((note, index) => (
                        <li key={index} data-on={index === beat} data-done={index <= beat}>
                            <button type="button" onClick={() => setBeat(index)}>{note}</button>
                        </li>
                    ))}
                </ol>
                {href
                    ? <a className="pill pill-tone" href={href} target="_blank" rel="noreferrer">{project.link ? t.open : t.code} <ArrowUpRight size={18} aria-hidden /></a>
                    : project.building && <span className="pill pill-quiet">{t.building}</span>}
            </div>

            <Devices project={project} desktop={shot.desktop} phone={face} alt={alt} sizes={['(max-width: 760px) 92vw, 64vw', '(max-width: 760px) 40vw, 22vw']} decode phoneRef={phone} />
        </article>
    )
}

// The rest, one card each: its first screens in the same window and phone, the name, one line of what it is and what it is built with
function Card({ project }: { project: Project }) {
    const t = useCopy().work
    const language = useTranslator((state) => state.language)
    const shot = project.screens[0]
    const href = project.link ?? project.github
    const inner = (
        <>
            <div className="card-media" style={{ '--tone': project.tone } as React.CSSProperties}>
                <Devices project={project} desktop={shot.desktop} phone={shot.phone} alt={`${t.screens} ${project.name}`} sizes={['(max-width: 760px) 60vw, 26vw', '(max-width: 760px) 20vw, 8vw']} decode={false} />
            </div>
            <div className="card-head">
                <h3>{project.name}</h3>
                {href ? <ArrowUpRight size={22} aria-hidden /> : project.building && <span className="card-badge">{t.building}</span>}
            </div>
            <p className="card-note">{project.notes[language][0]}</p>
            <p className="case-kind">{project.tools}</p>
        </>
    )
    return href
        ? <a className="card" href={href} target="_blank" rel="noreferrer" aria-label={`${project.name}: ${project.link ? t.open : t.code}`}>{inner}</a>
        : <article className="card">{inner}</article>
}

export function Work() {
    const t = useCopy().work
    const list = useRef<HTMLDivElement>(null)
    const stack = useRef<HTMLDivElement>(null)
    // The main projects get the full treatment; the older ones are cards
    const main = projects.filter((project) => !project.card)
    const rest = projects.filter((project) => project.card)

    // The cards come up one after another as the row reaches the screen
    useGSAP(() => {
        if (reducedMotion() || !rest.length) return
        gsap.from('.card', { y: 90, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: list.current, start: 'top 85%', once: true } })
    }, { scope: list })

    // Wide screens only, where a panel fits the viewport: each one is pinned by CSS and the next slides over it,
    // while the covered one sinks back and dims
    useGSAP(() => {
        if (reducedMotion()) return
        gsap.matchMedia().add('(min-width: 1001px)', () => {
            const panels = gsap.utils.toArray<HTMLElement>('.featured')
            panels.slice(0, -1).forEach((panel, index) => {
                gsap.to(panel, { scale: 0.92, '--shade': 0.35, ease: 'none', scrollTrigger: { trigger: panels[index + 1], start: 'top bottom', end: 'top top', scrub: true } })
            })
        })
    }, { scope: stack })

    return (
        <section className="work" id="trabalho">
            <div className="work-head">
                <h2 className="section-title work-title" aria-label={t.title}>
                    <span aria-hidden>{t.title1}</span>
                    <span className="word-tile word-tile-icon" aria-hidden><span><Code2 /></span></span>
                    <span aria-hidden>{t.title2}</span>
                </h2>
            </div>
            <div className="featured-stack" ref={stack}>
                {main.map((project, index) => <Featured key={project.name} project={project} flip={index % 2 === 1} index={index} />)}
            </div>
            {rest.length > 0 && (
                <div className="cards" ref={list}>
                    {rest.map((project) => <Card key={project.name} project={project} />)}
                </div>
            )}
        </section>
    )
}
