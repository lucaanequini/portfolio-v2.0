'use client'

import { ArrowUpRight } from 'lucide-react'

import { links } from '@/constants/content'
import { useCopy, useTranslator } from '@/hooks/use-translator'
import { useSplitReveal } from '@/components/site/gsap'

const [user, domain] = links.email.split('@')

const Letters = ({ text, offset = 0 }: { text: string, offset?: number }) => (
    <>
        {text.split('').map((char, index) => (
            <span key={index} className="char" style={{ '--c': offset + index } as React.CSSProperties}>{char}</span>
        ))}
    </>
)

export function Contact() {
    const t = useCopy().contact
    const footer = useCopy().footer
    const nav = useCopy().nav
    const language = useTranslator((state) => state.language)
    const lead = useSplitReveal<HTMLHeadingElement>('lines', language)

    return (
        <>
            <section className="contact" id="contato">
                <h2 className="contact-lead" key={language} ref={lead}>{t.lead}</h2>

                <a className="contact-email" href={`mailto:${links.email}`} aria-label={links.email}>
                    <span className="contact-user" aria-hidden><Letters text={`${user}@`} /></span>
                    <span className="contact-domain" aria-hidden><Letters text={domain} offset={user.length + 1} /></span>
                </a>

                <div className="contact-foot">
                    <div className="contact-links">
                        <a className="pill pill-sm pill-ghost" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden /></a>
                        <a className="pill pill-sm pill-ghost" href={links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} aria-hidden /></a>
                        <a className="pill pill-sm pill-ghost" href={links.cv} download>CV <ArrowUpRight size={16} aria-hidden /></a>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <span>{footer.what}</span>
                <nav aria-label={footer.nav}>
                    <a href="#trabalho">{nav.work}</a>
                    <a href="#servicos">{nav.services}</a>
                    <a href="#sobre">{nav.about}</a>
                    <a href="#trajetoria">{nav.path}</a>
                    <a href="#contato">{nav.contact}</a>
                </nav>
                <span>© 2026</span>
            </footer>
        </>
    )
}
