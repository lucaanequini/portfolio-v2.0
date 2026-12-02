import { ImageResponse } from 'next/og'

import { siteConfig } from '@/lib/site'

export const runtime = 'edge'
export const alt = `${siteConfig.shortName} - ${siteConfig.jobTitle}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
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
                <div style={{ fontSize: 36, color: '#202020' }}>{siteConfig.jobTitle}</div>
                <div style={{ fontSize: 96, fontWeight: 700, marginTop: 16 }}>{siteConfig.shortName}</div>
                <div style={{ fontSize: 32, color: '#202020', marginTop: 32 }}>
                    C# · .NET · Blazor · React · TypeScript · Go · São Paulo, Brazil
                </div>
            </div>
        ),
        { ...size }
    )
}
