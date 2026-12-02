'use client'

import { useEffect } from 'react'

// Adds .is-in to every .reveal once it enters; content stays visible if this never runs
export function RevealObserver() {
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return
                entry.target.classList.add('is-in')
                observer.unobserve(entry.target)
            })
        }, { rootMargin: '0px 0px -12% 0px' })
        const watch = () => document.querySelectorAll('.reveal:not(.is-in)').forEach((element) => observer.observe(element))
        watch()
        // Elements React mounts later (a language switch re-keys them) would otherwise stay hidden; observe() ignores repeats
        const mutations = new MutationObserver(watch)
        mutations.observe(document.body, { childList: true, subtree: true })
        document.documentElement.classList.add('motion-ready')
        return () => { observer.disconnect(); mutations.disconnect() }
    }, [])

    return null
}
