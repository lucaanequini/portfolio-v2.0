import { siteConfig } from "@/lib/site"
import { works } from "@/constants/works"
import { services, faqs, pick } from "@/constants/content"
import type { Language } from "@/hooks/use-translator"

// JSON-LD so search engines and AI answer engines can read who Luca is,
// what he does and which projects he built, without parsing the layout.
export const StructuredData = ({ language }: { language: Language }) => {
    const personId = `${siteConfig.url}/#person`
    const copy = siteConfig.i18n[language]
    const pageUrl = `${siteConfig.url}${copy.path === '/' ? '' : copy.path}`
    const serviceId = `${siteConfig.url}/#service`

    const projects = Object.values(works).map((work) => ({
        '@type': 'CreativeWork',
        name: work.title,
        description: language === 'en' ? work.descriptionEn : work.descriptionBr,
        keywords: work.techStack.join(', '),
        ...(work.link ? { url: work.link } : {}),
        ...(work.github ? { codeRepository: work.github } : {}),
        creator: { '@id': personId },
    }))

    const data = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Person',
                '@id': personId,
                name: siteConfig.name,
                alternateName: siteConfig.shortName,
                givenName: 'Luca',
                familyName: 'Antoniazzi',
                jobTitle: siteConfig.jobTitle,
                description: siteConfig.description,
                url: siteConfig.url,
                image: `${siteConfig.url}/bio.jpg`,
                worksFor: { '@type': 'Organization', name: siteConfig.worksFor.name },
                alumniOf: {
                    '@type': 'CollegeOrUniversity',
                    name: siteConfig.alumniOf.name,
                    alternateName: siteConfig.alumniOf.alternateName,
                },
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: siteConfig.location.city,
                    addressRegion: siteConfig.location.region,
                    addressCountry: siteConfig.location.country,
                },
                knowsAbout: siteConfig.knowsAbout,
                knowsLanguage: ['pt-BR', 'en', 'es', 'de'],
                sameAs: [siteConfig.github, siteConfig.linkedin],
                makesOffer: { '@id': serviceId },
            },
            {
                // Freelance offer: lets search and AI engines answer
                // "who can build my website / app / automation" with Luca.
                '@type': 'ProfessionalService',
                '@id': serviceId,
                name: language === 'en'
                    ? `${siteConfig.shortName}: websites, web platforms, apps and automations`
                    : `${siteConfig.shortName}: sites, plataformas web, apps e automações`,
                description: copy.description,
                url: pageUrl,
                image: `${siteConfig.url}/bio.jpg`,
                founder: { '@id': personId },
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: siteConfig.location.city,
                    addressRegion: siteConfig.location.region,
                    addressCountry: siteConfig.location.country,
                },
                areaServed: [
                    { '@type': 'Country', name: 'Brazil' },
                    { '@type': 'Place', name: language === 'en' ? 'Worldwide (remote)' : 'Mundo todo (remoto)' },
                ],
                availableLanguage: ['Portuguese', 'English'],
                knowsAbout: siteConfig.knowsAbout,
                sameAs: [siteConfig.github, siteConfig.linkedin],
                hasOfferCatalog: {
                    '@type': 'OfferCatalog',
                    name: language === 'en' ? 'Services' : 'Serviços',
                    itemListElement: services.map((service) => ({
                        '@type': 'Offer',
                        itemOffered: {
                            '@type': 'Service',
                            name: pick(service.name, language),
                            description: pick(service.description, language),
                            provider: { '@id': personId },
                            areaServed: language === 'en' ? 'Brazil and worldwide (remote)' : 'Brasil e exterior (remoto)',
                        },
                    })),
                },
            },
            {
                '@type': 'WebSite',
                '@id': `${siteConfig.url}/#website`,
                url: siteConfig.url,
                name: `${siteConfig.shortName} Portfolio`,
                inLanguage: ['pt-BR', 'en'],
                author: { '@id': personId },
            },
            {
                '@type': 'ProfilePage',
                '@id': `${pageUrl}#profile`,
                url: pageUrl,
                name: copy.title,
                description: copy.description,
                inLanguage: copy.htmlLang,
                mainEntity: { '@id': personId },
                isPartOf: { '@id': `${siteConfig.url}/#website` },
                hasPart: projects,
            },
            {
                '@type': 'FAQPage',
                '@id': `${pageUrl}#faq`,
                url: pageUrl,
                inLanguage: copy.htmlLang,
                isPartOf: { '@id': `${siteConfig.url}/#website` },
                mainEntity: faqs.map((faq) => ({
                    '@type': 'Question',
                    name: pick(faq.question, language),
                    acceptedAnswer: { '@type': 'Answer', text: pick(faq.answer, language) },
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
