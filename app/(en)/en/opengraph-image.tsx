import { renderOgImage, ogSize } from '@/lib/og'

export const runtime = 'edge'
export const alt = 'Luca Antoniazzi, developer of websites, web platforms, apps and automations'
export const size = ogSize
export const contentType = 'image/png'

export default function OpengraphImage() {
    return renderOgImage('en')
}
