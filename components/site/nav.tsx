'use client'

import { useEffect, useRef, useState } from 'react'

import { useCopy, useTranslator } from '@/hooks/use-translator'

export function Nav() {
    const t = useCopy().nav
    const { language, toggle } = useTranslator()
    const [hidden, setHidden] = useState(false)
    const [open, setOpen] = useState(false)
    const lastY = useRef(0)

    useEffect(() => {
        document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    }, [language])

    // Hide on the way down, return on the way up: the bar is there when the reader looks for it
    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY
            setHidden(y > 120 && y > lastY.current)
            lastY.current = y
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
        if (!open) return
        const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open])

    const items = [
        { href: '#trabalho', label: t.work },
        { href: '#sobre', label: t.about },
        { href: '#servicos', label: t.services },
        { href: '#trajetoria', label: t.path },
        { href: '#contato', label: t.contact },
    ]

    return (
        <header className="nav" data-hidden={hidden && !open} data-open={open}>
            <div className="nav-pill">
                <a className="nav-mark" href="#inicio" aria-label="Luca Anequini">LAA</a>
                <nav className="nav-links" aria-label={t.label}>
                    {items.map((item) => (
                        <a key={item.href} href={item.href}>{item.label}</a>
                    ))}
                </nav>
                <button type="button" className="nav-lang" onClick={toggle} aria-label={t.switchLabel}>{t.switch}</button>
                <button type="button" className="nav-menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
                    {open ? t.close : t.menu}
                </button>
            </div>
            <div className="menu" id="menu" hidden={!open}>
                {items.map((item, index) => (
                    <a key={item.href} href={item.href} style={{ '--i': index } as React.CSSProperties} onClick={() => setOpen(false)}>{item.label}</a>
                ))}
                <button type="button" className="menu-lang" onClick={toggle}>{t.switchLabel}</button>
            </div>
        </header>
    )
}
