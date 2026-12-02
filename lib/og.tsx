import { ImageResponse } from 'next/og'

import type { Language } from '@/constants/content'

export const ogSize = { width: 1200, height: 630 }

const copy: Record<Language, { role: string; line: string; foot: string }> = {
    pt: {
        role: 'Desenvolvedor full-stack',
        line: 'Sites · Plataformas · Apps · Automações · IA',
        foot: 'React · Next.js · .NET · Go · São Paulo, Brasil',
    },
    en: {
        role: 'Full-stack developer',
        line: 'Websites · Platforms · Apps · Automations · AI',
        foot: 'React · Next.js · .NET · Go · São Paulo, Brazil',
    },
}

// The page's own palette: warm paper, near-black ink, orange accent
export function renderOgImage(language: Language) {
    const text = copy[language]
    return new ImageResponse(
        (
            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '80px', background: '#f5f2ed', color: '#0b0d12' }}>
                <div style={{ display: 'flex', fontSize: 34, color: '#ff5a1f', fontWeight: 600 }}>{text.role}</div>
                <div style={{ display: 'flex', fontSize: 120, fontWeight: 700, letterSpacing: '-0.05em', marginTop: 12 }}>Luca Anequini</div>
                <div style={{ display: 'flex', fontSize: 40, marginTop: 28 }}>{text.line}</div>
                <div style={{ display: 'flex', fontSize: 28, color: '#5b6270', marginTop: 16 }}>{text.foot}</div>
            </div>
        ),
        { ...ogSize }
    )
}
