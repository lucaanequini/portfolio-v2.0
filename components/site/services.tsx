'use client'

import { ArrowUpRight, Plus, Sparkles } from 'lucide-react'

import { links } from '@/constants/content'
import { useCopy, useTranslator } from '@/hooks/use-translator'
import { useSplitReveal } from '@/components/site/gsap'

// The second half of About: what a client can hire, then the questions they ask first. The FAQ text is
// mirrored in the page's FAQPage JSON-LD (structured-data.tsx), so search and AI engines quote what the page shows
export function Services() {
    const t = useCopy().services
    const hero = useCopy().hero
    const language = useTranslator((state) => state.language)
    const lead = useSplitReveal<HTMLParagraphElement>('lines', language)

    return (
        <div className="services" id="servicos">
            <h3 className="services-kicker reveal">{t.title}</h3>
            <p className="section-lead services-lead" key={language} ref={lead}><span>{t.lead1}</span> <span className="lead-quiet">{t.lead2}</span></p>

            <ul className="services-list">
                {t.items.map((item, index) => (
                    <li key={item.name} className="reveal" data-featured={item.featured ?? false} style={{ '--d': index % 2 } as React.CSSProperties}>
                        <span className="services-num" aria-hidden>
                            {item.featured ? <Sparkles size={18} /> : null}
                            {String(index + 1).padStart(2, '0')}
                        </span>
                        <h4>{item.name}</h4>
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
        </div>
    )
}
