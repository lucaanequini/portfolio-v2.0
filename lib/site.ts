import type { Language } from '@/constants/content'

// Central site config used by metadata, sitemap, robots, llms.txt and structured data.
// Set NEXT_PUBLIC_SITE_URL on Vercel once the new domain is chosen.
export const site = {
    url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio-v2-0-seven.vercel.app').replace(/\/$/, ''),
    name: 'Luca Anequini',
    fullName: 'Luca Anequini Antoniazzi',
    location: { city: 'São Paulo', region: 'SP', country: 'BR' },
    knowsAbout: [
        'Full-stack development',
        'Web development',
        'Landing pages',
        'Search engine optimization',
        'Generative engine optimization',
        'SaaS',
        'Process automation',
        'API integration',
        'Distributed systems',
        'Real-time systems',
        'AI agents',
        'C#',
        '.NET',
        'Blazor',
        '.NET MAUI',
        'SignalR',
        'Semantic Kernel',
        'Azure OpenAI',
        'RAG',
        'React',
        'Next.js',
        'TypeScript',
        'Node.js',
        'Go',
        'PostgreSQL',
        'GSAP',
    ],
}

type LanguageMeta = {
    path: string
    htmlLang: string
    locale: string
    title: string
    description: string
    keywords: string[]
}

// Per-language copy for <title>, meta description and Open Graph. "/" is Portuguese, "/en" is English.
export const meta: Record<Language, LanguageMeta> = {
    pt: {
        path: '/',
        htmlLang: 'pt-BR',
        locale: 'pt_BR',
        title: 'Luca Anequini | Desenvolvedor full-stack de sites, plataformas, apps e automações',
        description:
            'Luca Anequini é desenvolvedor full-stack e engenheiro de software em São Paulo. Cria landing pages e sites otimizados para o Google e para buscas com IA (GEO), plataformas web e SaaS, apps web e mobile, APIs, automações e agentes de IA sob medida, para clientes do Brasil e do exterior. Peça um orçamento.',
        keywords: [
            'desenvolvedor full-stack',
            'desenvolvedor freelancer',
            'programador freelancer São Paulo',
            'criação de sites',
            'landing page',
            'desenvolvimento de plataformas web',
            'desenvolvimento de SaaS',
            'desenvolvimento de aplicativos',
            'automação de processos',
            'agentes de IA',
            'otimização para IA',
            'GEO',
            'SEO para IA',
            'desenvolvedor .NET',
            'desenvolvedor React',
            'desenvolvedor Next.js',
            'Luca Anequini',
            'Luca Anequini Antoniazzi',
        ],
    },
    en: {
        path: '/en',
        htmlLang: 'en',
        locale: 'en_US',
        title: 'Luca Anequini | Full-stack Developer for Websites, Platforms, Apps and Automations',
        description:
            'Luca Anequini is a full-stack developer and software engineer in São Paulo, Brazil. He builds landing pages and websites optimised for Google and AI search (GEO), web platforms and SaaS, web and mobile apps, APIs, automations and AI agents for clients in Brazil and worldwide. Get a quote.',
        keywords: [
            'full-stack developer',
            'freelance developer',
            'freelance software engineer Brazil',
            'hire web developer',
            'website development',
            'landing page development',
            'web platform development',
            'SaaS development',
            'app development',
            'process automation',
            'AI agents',
            'AI search optimization',
            'GEO',
            '.NET developer',
            'React developer',
            'Next.js developer',
            'Luca Anequini',
            'Luca Anequini Antoniazzi',
        ],
    },
}

export const pageUrl = (language: Language) => `${site.url}${language === 'en' ? '/en' : ''}`
