import { ImageResponse } from 'next/og'

import { siteConfig } from '@/lib/site'
import type { Language } from '@/hooks/use-translator'

export const ogSize = { width: 1200, height: 630 }

const copy = {
    'pt-br': {
        role: 'Engenheiro de Software',
        line: 'Sites · Plataformas web · Apps · Automações',
        footer: 'React · Next.js · C#/.NET · Go · São Paulo, Brasil',
    },
    en: {
        role: 'Software Engineer',
        line: 'Websites · Web platforms · Apps · Automations',
        footer: 'React · Next.js · C#/.NET · Go · São Paulo, Brazil',
    },
}

export function renderOgImage(language: Language) {
    const text = copy[language]
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    padding: '80px',
                    background: '#ffffff',
                    color: '#0019ff',
                }}
            >
                <div style={{ fontSize: 36, color: '#202020' }}>{text.role}</div>
                <div style={{ fontSize: 96, fontWeight: 700, marginTop: 16 }}>{siteConfig.shortName}</div>
                <div style={{ fontSize: 40, color: '#202020', marginTop: 32 }}>{text.line}</div>
                <div style={{ fontSize: 28, color: '#202020', marginTop: 16 }}>{text.footer}</div>
            </div>
        ),
        { ...ogSize }
    )
}
