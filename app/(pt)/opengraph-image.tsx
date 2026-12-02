import { renderOgImage, ogSize } from '@/lib/og'

export const runtime = 'edge'
export const alt = 'Luca Anequini, desenvolvedor full-stack de sites, plataformas, apps e automações'
export const size = ogSize
export const contentType = 'image/png'

export default function OpengraphImage() {
    return renderOgImage('pt')
}
