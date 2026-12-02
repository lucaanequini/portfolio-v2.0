'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Plus, Wrench } from 'lucide-react'

import { links } from '@/constants/content'
import { useCopy, useTranslator } from '@/hooks/use-translator'
import { useSplitReveal } from '@/components/site/gsap'

const ramp = (value: number, from: number, to: number) => Math.min(Math.max((value - from) / (to - from), 0), 1)

// What a client can hire, then the questions they ask first. The FAQ text is mirrored in the page's
// FAQPage JSON-LD (structured-data.tsx), so search and AI engines quote the same answers the page shows
export function Services() {
    const t = useCopy().services
    const nav = useCopy().nav
    const hero = useCopy().hero
    const language = useTranslator((state) => state.language)
    const reduce = useReducedMotion()
    const title = useRef<HTMLHeadingElement>(null)
    const first = useSplitReveal<HTMLSpanElement>('chars', language)
    const second = useSplitReveal<HTMLSpanElement>('chars', language)
    const lead = useSplitReveal<HTMLParagraphElement>('lines', language)

    // The tool tile swings upright as the title crosses the screen, like the tiles in About and Path
    const { scrollYProgress } = useScroll({ target: title, offset: ['start end', 'end 0.4'] })
    const tilt = useTransform(scrollYProgress, (p) => {
        const k = ramp(p, 0, 1)
        return `translate3d(0, ${(1 - k) * 40}%, 0) rotate(${-12 + k * 20}deg) scale(${0.7 + k * 0.3})`
    })

    return (
        <section className="services" id="servicos" aria-label={nav.services}>
            <h2 className="section-title services-title" ref={title} aria-label={`${t.title1} ${t.title2}`}>
                <span aria-hidden key={`a${language}`} ref={first}>{t.title1}</span>
                <motion.span className="word-tile word-tile-icon" aria-hidden style={{ transform: reduce ? undefined : tilt }}>
                    <span><Wrench /></span>
                </motion.span>
                <span aria-hidden key={`b${language}`} ref={second}>{t.title2}</span>
            </h2>

            <p className="section-lead services-lead" key={language} ref={lead}><span>{t.lead1}</span> <span className="lead-quiet">{t.lead2}</span></p>

            <ul className="services-list">
                {t.items.map((item, index) => (
                    <li key={item.name} className="reveal" style={{ '--d': index % 3 } as React.CSSProperties}>
                        <span className="services-num" aria-hidden>{String(index + 1).padStart(2, '0')}</span>
                        <h3>{item.name}</h3>
                        <p>{item.body}</p>
                    </li>
                ))}
            </ul>

            <div className="services-faq">
                <h3 className="services-faq-title reveal">{t.faqTitle}</h3>
                <div>
                    {t.faqs.map((faq, index) => (
                        <details key={faq.q} className="reveal" style={{ '--d': index } as React.CSSProperties}>
                            <summary>
                                <span>{faq.q}</span>
                                <Plus size={22} aria-hidden />
                            </summary>
                            <p>{faq.a}</p>
                        </details>
                    ))}
                    <div className="services-cta reveal">
                        <a className="pill pill-accent" href={`mailto:${links.email}`}>
                            {hero.talk} <ArrowUpRight size={18} aria-hidden />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
