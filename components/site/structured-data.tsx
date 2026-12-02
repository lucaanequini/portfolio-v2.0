import { copy, links, projects, stops, type Language } from '@/constants/content'
import { meta, pageUrl, site } from '@/lib/site'

// JSON-LD so search engines and AI answer engines can read who Luca is, what a client can hire him for,
// what he has built and the answers to the questions clients ask first, without parsing the animated layout
export function StructuredData({ language }: { language: Language }) {
    const t = copy[language]
    const page = meta[language]
    const url = pageUrl(language)
    const person = `${site.url}/#person`
    const service = `${site.url}/#service`
    const website = `${site.url}/#website`
    const address = {
        '@type': 'PostalAddress',
        addressLocality: site.location.city,
        addressRegion: site.location.region,
        addressCountry: site.location.country,
    }
    const robotec = stops.find((stop) => stop.tag.en === 'Robotec')

    const data = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Person',
                '@id': person,
                name: site.name,
                alternateName: site.fullName,
                givenName: 'Luca',
                familyName: 'Anequini Antoniazzi',
                jobTitle: language === 'pt' ? 'Desenvolvedor full-stack e engenheiro de software' : 'Full-stack developer and software engineer',
                description: page.description,
                url: site.url,
                image: `${site.url}/portrait.jpg`,
                email: `mailto:${links.email}`,
                address,
                worksFor: { '@type': 'Organization', name: 'Robotec Solutions' },
                hasOccupation: robotec && {
                    '@type': 'Occupation',
                    name: robotec.role[language],
                    description: robotec.body[language],
                    skills: robotec.tools.join(', '),
                },
                alumniOf: [
                    { '@type': 'CollegeOrUniversity', name: 'Centro Universitário FEI' },
                    { '@type': 'CollegeOrUniversity', name: 'FIAP' },
                ],
                knowsAbout: site.knowsAbout,
                knowsLanguage: ['pt-BR', 'en', 'es', 'de'],
                sameAs: [links.github, links.linkedin],
                makesOffer: { '@id': service },
            },
            {
                // The freelance offer: lets engines answer "who can build my site / app / automation" with Luca
                '@type': 'ProfessionalService',
                '@id': service,
                name: language === 'pt'
                    ? 'Luca Anequini: landing pages e sites otimizados para IA, plataformas, apps, automações e agentes de IA'
                    : 'Luca Anequini: AI-optimised landing pages and websites, platforms, apps, automations and AI agents',
                description: page.description,
                url,
                image: `${site.url}/portrait.jpg`,
                email: links.email,
                founder: { '@id': person },
                address,
                areaServed: [
                    { '@type': 'Country', name: language === 'pt' ? 'Brasil' : 'Brazil' },
                    { '@type': 'Place', name: language === 'pt' ? 'Mundo todo, de forma remota' : 'Worldwide, remotely' },
                ],
                availableLanguage: ['Portuguese', 'English'],
                knowsAbout: site.knowsAbout,
                sameAs: [links.github, links.linkedin],
                hasOfferCatalog: {
                    '@type': 'OfferCatalog',
                    name: t.nav.services,
                    itemListElement: t.services.items.map((item) => ({
                        '@type': 'Offer',
                        itemOffered: {
                            '@type': 'Service',
                            name: item.name,
                            description: item.body,
                            provider: { '@id': person },
                        },
                    })),
                },
            },
            {
                '@type': 'WebSite',
                '@id': website,
                url: site.url,
                name: site.name,
                inLanguage: ['pt-BR', 'en'],
                author: { '@id': person },
            },
            {
                '@type': 'ProfilePage',
                '@id': `${url}#page`,
                url,
                name: page.title,
                description: page.description,
                inLanguage: page.htmlLang,
                isPartOf: { '@id': website },
                mainEntity: { '@id': person },
                hasPart: projects.map((project) => ({
                    '@type': 'CreativeWork',
                    name: project.name,
                    genre: project.kind[language],
                    description: project.notes[language].join(' '),
                    keywords: project.tools.split(' · ').join(', '),
                    ...(project.link ? { url: project.link } : {}),
                    ...(project.github ? { codeRepository: project.github } : {}),
                    creator: { '@id': person },
                })),
            },
            {
                '@type': 'FAQPage',
                '@id': `${url}#faq`,
                url,
                inLanguage: page.htmlLang,
                isPartOf: { '@id': website },
                mainEntity: t.services.faqs.map((faq) => ({
                    '@type': 'Question',
                    name: faq.q,
                    acceptedAnswer: { '@type': 'Answer', text: faq.a },
                })),
            },
        ],
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
    )
}
