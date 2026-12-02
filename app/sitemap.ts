import type { MetadataRoute } from 'next'

import { siteConfig } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
    const languages = {
        'pt-BR': siteConfig.url,
        en: `${siteConfig.url}/en`,
    }
    return [
        {
            url: siteConfig.url,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 1,
            alternates: { languages },
        },
        {
            url: `${siteConfig.url}/en`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 1,
            alternates: { languages },
        },
        {
            url: `${siteConfig.url}/llms.txt`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.5,
        },
    ]
}
