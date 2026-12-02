'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown, ChevronUp, Milestone } from 'lucide-react'

import { stops, type Language, type Stop } from '@/constants/content'
import { useCopy, useTranslator } from '@/hooks/use-translator'
import { useSplitReveal } from '@/components/site/gsap'

// 0 before `from`, 1 after `to`, linear between (function transforms: see hero.tsx)
const ramp = (value: number, from: number, to: number) => Math.min(Math.max((value - from) / (to - from), 0), 1)

// The ruler reads oldest on the left, from the oldest stop's year up to the year the last dated stop ends.
// Its span comes from the data, not the clock, so the prerendered page and the browser draw the same ruler
// shortcut: an ongoing bar stops at END, so once today passes it add a later stop or widen END
const START = Math.floor(Math.min(...stops.map((stop) => stop.from)))
const END = Math.ceil(Math.max(...stops.flatMap((stop) => [stop.from, stop.to ?? 0])))
// Until the browser knows today, ongoing bars end where the newest stop starts
const LATEST = Math.max(...stops.map((stop) => stop.from))
const x = (year: number) => ((year - START) / (END - START)) * 100
const years = Array.from({ length: END - START + 1 }, (_, i) => START + i)
const ticks = Array.from({ length: (END - START) * 4 + 1 }, (_, i) => START + i / 4)

// Stops that overlap in time take separate lanes: each stop takes the first lane free by the time it starts
const lanes: number[] = []
const laneOf = new Map<Stop, number>()
;[...stops].sort((a, b) => a.from - b.from).forEach((stop) => {
    const free = lanes.findIndex((end) => end <= stop.from)
    const lane = free < 0 ? lanes.length : free
    lanes[lane] = stop.to ?? Infinity
    laneOf.set(stop, lane)
})

// One digit of a split-flap board. The new top shows at once and the old bottom stays; over them the old top
// leaf falls, then the new bottom leaf lands. The leaves are opaque, so only one digit ever shows per half
function Flap({ value, index }: { value: string; index: number }) {
    const [shown, setShown] = useState(value)
    const [flip, setFlip] = useState<{ from: string; n: number } | null>(null)
    const reduce = useReducedMotion()

    useEffect(() => {
        if (value === shown) return
        if (reduce) return setShown(value)
        setFlip((current) => ({ from: shown, n: (current?.n ?? 0) + 1 }))
        setShown(value)
    }, [value, shown, reduce])

    return (
        <span className="flap" style={{ '--i': index } as React.CSSProperties}>
            <span className="flap-size">{shown}</span>
            <span className="flap-half flap-top">{shown}</span>
            <span className="flap-half flap-bottom">{flip ? flip.from : shown}</span>
            {flip && (
                <>
                    <span key={`fall${flip.n}`} className="flap-half flap-top flap-leaf flap-fall">{flip.from}</span>
                    <span key={`land${flip.n}`} className="flap-half flap-bottom flap-leaf flap-land" onAnimationEnd={() => setFlip(null)}>{shown}</span>
                </>
            )}
        </span>
    )
}

// Where the scroll stands in time: `place` runs 0 to n - 1 across the stops, and between two stops the time moves evenly from one's start to the next's
const timeAt = (place: number) => {
    const i = Math.min(Math.max(Math.floor(place), 0), stops.length - 2)
    return stops[i].from + (stops[i + 1].from - stops[i].from) * (place - i)
}

// The other stops still running when this one starts, named beside it so the bars the playhead crosses all have a title
const alongside = (stop: Stop) => stops.filter((other) => other !== stop && other.from <= stop.from && stop.from < (other.to ?? Infinity))

// One stop's story. It swaps in at once, at the halfway point where the year flips; the others stay in the cell, hidden, to hold its height
function Post({ stop, on, when, also, language }: { stop: Stop; on: boolean; when: string; also: string; language: Language }) {
    return (
        <div className="path-post" data-on={on} aria-hidden={!on}>
            <p className="path-when">{when}</p>
            <h3>{stop.role[language]}</h3>
            <p className="path-where">{stop.where[language]}</p>
            {alongside(stop).length > 0 && <p className="path-also">{also} {alongside(stop).map((other) => other.role[language]).join(' · ')}</p>}
            {stop.body[language] && <p className="path-text">{stop.body[language]}</p>}
            {stop.tools.length > 0 && (
                <ul className="path-chips">
                    {stop.tools.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
            )}
        </div>
    )
}

export function Path() {
    const t = useCopy().path
    const language = useTranslator((state) => state.language)
    const reduce = useReducedMotion()
    const title = useRef<HTMLHeadingElement>(null)
    const track = useRef<HTMLDivElement>(null)
    const [active, setActive] = useState(0)
    const [today, setToday] = useState(LATEST)
    const first = useSplitReveal<HTMLSpanElement>('chars', language)
    const second = useSplitReveal<HTMLSpanElement>('chars', language)
    const lead = useSplitReveal<HTMLParagraphElement>('lines', language)

    // The sign tile swings upright as the title crosses the screen, like the portrait in About
    const { scrollYProgress: titleProgress } = useScroll({ target: title, offset: ['start end', 'end 0.4'] })
    const tilt = useTransform(titleProgress, (p) => {
        const k = ramp(p, 0, 1)
        return `translate3d(0, ${(1 - k) * 40}%, 0) rotate(${14 - k * 22}deg) scale(${0.7 + k * 0.3})`
    })

    // The stage stays pinned while the track scrolls past. Everything on it follows the scroll continuously:
    // the stories slide through, the playhead runs along the ruler; only the year flips, when the nearest stop changes
    const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
    const place = useTransform(scrollYProgress, (p) => p * (stops.length - 1))
    const head = useTransform(place, (f) => `translateX(${x(timeAt(f))}%)`)
    useMotionValueEvent(place, 'change', (f) => setActive(Math.round(f)))

    // The buttons and the ruler scroll to the point where a stop sits fully in place
    const go = (index: number) => {
        if (!track.current || index < 0 || index >= stops.length) return
        const top = track.current.getBoundingClientRect().top + window.scrollY
        const span = track.current.offsetHeight - window.innerHeight
        window.scrollTo({ top: top + (span * index) / (stops.length - 1), behavior: reduce ? 'auto' : 'smooth' })
    }

    useEffect(() => {
        const now = new Date()
        setToday(Math.min(END, now.getFullYear() + now.getMonth() / 12))
    }, [])

    const when = (stop: Stop) => {
        const from = Math.floor(stop.from)
        if (stop.to === null) return `${from} — ${t.now}`
        const to = Math.floor(stop.to)
        return to === from ? `${from}` : `${from} — ${to}`
    }
    const stop = stops[active]

    return (
        <section className="path" id="trajetoria">
            <h2 className="section-title path-title" ref={title} aria-label={`${t.title1} ${t.title2}`}>
                <span aria-hidden key={`a${language}`} ref={first}>{t.title1}</span>
                <motion.span className="word-tile word-tile-icon" aria-hidden style={{ transform: reduce ? undefined : tilt }}>
                    <span><Milestone /></span>
                </motion.span>
                <span aria-hidden key={`b${language}`} ref={second}>{t.title2}</span>
            </h2>

            <p className="section-lead path-lead" key={language} ref={lead}><span>{t.lead1}</span> <span className="lead-quiet">{t.lead2}</span></p>

            <div className="path-track" ref={track} style={{ '--n': stops.length } as React.CSSProperties}>
                <div className="path-stage">
                    <div className="path-main">
                        <p className="path-year" aria-hidden>
                            {String(Math.floor(stop.from)).split('').map((digit, index) => <Flap key={index} value={digit} index={index} />)}
                        </p>

                        <div className="path-posts">
                            {stops.map((item, index) => (
                                <Post key={item.from} stop={item} on={index === active} when={when(item)} also={t.also} language={language} />
                            ))}
                        </div>

                        <div className="path-steps">
                            <button type="button" aria-label={t.older} disabled={active === 0} onClick={() => go(active - 1)}><ChevronUp size={20} aria-hidden /></button>
                            <button type="button" aria-label={t.newer} disabled={active === stops.length - 1} onClick={() => go(active + 1)}><ChevronDown size={20} aria-hidden /></button>
                        </div>
                    </div>

                    <div className="path-ruler" style={{ '--lanes': lanes.length } as React.CSSProperties}>
                        <div className="path-years" aria-hidden>
                            {years.map((year) => <span key={year} style={{ left: `${x(year)}%` }}>{year}</span>)}
                        </div>
                        <div className="path-ticks" aria-hidden>
                            {ticks.map((tick) => <i key={tick} data-major={Number.isInteger(tick)} style={{ left: `${x(tick)}%` }} />)}
                        </div>
                        <ol className="path-bars" aria-label={t.ruler}>
                            {stops.map((item, index) => (
                                <li key={item.from} style={{ left: `${x(item.from)}%`, width: `${x(item.to ?? today) - x(item.from)}%`, '--lane': laneOf.get(item), '--tone': item.tone } as React.CSSProperties}>
                                    <button type="button" data-on={index === active} data-along={alongside(stop).includes(item)} aria-current={index === active} aria-label={`${item.role[language]}, ${when(item)}`} onClick={() => go(index)}>
                                        <i />
                                        <span>{item.tag[language]}</span>
                                    </button>
                                </li>
                            ))}
                        </ol>
                        <motion.span className="path-head" aria-hidden style={{ transform: head }}><i style={{ '--tone': stop.tone } as React.CSSProperties} /></motion.span>
                    </div>
                </div>
            </div>
        </section>
    )
}
