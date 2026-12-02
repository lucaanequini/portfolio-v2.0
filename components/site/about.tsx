'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

import { certificates, links } from '@/constants/content'
import { useCopy, useTranslator } from '@/hooks/use-translator'
import { useSplitReveal } from '@/components/site/gsap'
import { Services } from '@/components/site/services'

// 0 before `from`, 1 after `to`, linear between (function transforms: see hero.tsx)
const ramp = (value: number, from: number, to: number) => Math.min(Math.max((value - from) / (to - from), 0), 1)

export function About() {
    const t = useCopy().about
    const language = useTranslator((state) => state.language)
    const reduce = useReducedMotion()
    const title = useRef<HTMLHeadingElement>(null)
    const first = useSplitReveal<HTMLSpanElement>('chars', language)
    const second = useSplitReveal<HTMLSpanElement>('chars', language)
    const lead = useSplitReveal<HTMLParagraphElement>('lines', language)

    // The portrait tile tips upright and settles as the title crosses the screen
    const { scrollYProgress } = useScroll({ target: title, offset: ['start end', 'end 0.4'] })
    const tilt = useTransform(scrollYProgress, (p) => {
        const k = ramp(p, 0, 1)
        return `translate3d(0, ${(1 - k) * 40}%, 0) rotate(${-16 + k * 22}deg) scale(${0.7 + k * 0.3})`
    })

    return (
        <section className="about" id="sobre">
            <h2 className="section-title about-title" ref={title} aria-label={`${t.title1} ${t.title2}`}>
                <span aria-hidden key={`a${language}`} ref={first}>{t.title1}</span>
                <motion.span className="word-tile" style={{ transform: reduce ? undefined : tilt }}>
                    <span><Image src="/portrait-face.jpg" alt={t.portraitAlt} fill sizes="200px" /></span>
                </motion.span>
                <span aria-hidden key={`b${language}`} ref={second}>{t.title2}</span>
            </h2>

            <p className="section-lead about-lead" key={language} ref={lead}><span>{t.lead1}</span> <span className="lead-quiet">{t.lead2}</span></p>

            <div className="about-grid">
                <div className="about-body">
                    {t.body.map((paragraph, index) => (
                        <p key={index} className="reveal" style={{ '--d': index } as React.CSSProperties}>{paragraph}</p>
                    ))}
                    <div className="reveal" style={{ '--d': 2 } as React.CSSProperties}>
                        <a className="pill pill-accent" href={links.cv} download>
                            {t.cv} <ArrowUpRight size={18} aria-hidden />
                        </a>
                    </div>

                    <dl className="about-facts">
                        {t.facts.map((fact, index) => (
                            <div key={fact.label} className="reveal" style={{ '--d': index } as React.CSSProperties}>
                                <dt>{fact.label}</dt>
                                <dd>{fact.value}</dd>
                            </div>
                        ))}
                        <div className="reveal" style={{ '--d': t.facts.length } as React.CSSProperties}>
                            <dt>{t.certsTitle}</dt>
                            {certificates.map((cert) => (
                                <dd key={cert.link}>
                                    <a href={cert.link} target="_blank" rel="noreferrer">
                                        {typeof cert.title === 'string' ? cert.title : cert.title[language]}, {cert.issuer} {cert.year} <ArrowUpRight size={14} aria-hidden />
                                    </a>
                                </dd>
                            ))}
                        </div>
                    </dl>
                </div>

                {/* The cut-out portrait stands in front of an accent disc and dissolves into the ground at the waist */}
                <div className="about-portrait reveal" aria-hidden>
                    <Image src="/portrait-cut.png" alt="" fill sizes="(max-width: 760px) 90vw, 40vw" />
                </div>
            </div>

            <Services />
        </section>
    )
}
