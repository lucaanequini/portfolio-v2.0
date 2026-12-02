import { siteConfig } from "@/lib/site"
import { works } from "@/constants/works"

// JSON-LD so search engines and AI answer engines can read who Luca is,
// what he does and which projects he built, without parsing the layout.
export const StructuredData = () => {
    const personId = `${siteConfig.url}/#person`

    const projects = Object.values(works).map((work) => ({
        '@type': 'CreativeWork',
        name: work.title,
        description: work.descriptionEn,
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
            },
            {
                '@type': 'WebSite',
                '@id': `${siteConfig.url}/#website`,
                url: siteConfig.url,
                name: `${siteConfig.shortName} Portfolio`,
                inLanguage: ['en', 'pt-BR'],
                author: { '@id': personId },
            },
            {
                '@type': 'ProfilePage',
                '@id': `${siteConfig.url}/#profile`,
                url: siteConfig.url,
                name: siteConfig.title,
                mainEntity: { '@id': personId },
                isPartOf: { '@id': `${siteConfig.url}/#website` },
                hasPart: projects,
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
