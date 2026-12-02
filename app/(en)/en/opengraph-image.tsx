import { renderOgImage, ogSize } from '@/lib/og'

export const runtime = 'edge'
export const alt = 'Luca Anequini, full-stack developer for websites, platforms, apps and automations'
export const size = ogSize
export const contentType = 'image/png'

export default function OpengraphImage() {
    return renderOgImage('en')
}
