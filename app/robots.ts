import type { MetadataRoute } from 'next'

import { siteConfig } from '@/lib/site'

// AI search and answer crawlers are allowed explicitly so the portfolio
// can be cited in generative search results (GEO / GSO).
const aiCrawlers = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-SearchBot',
    'Claude-User',
    'PerplexityBot',
    'Perplexity-User',
    'Google-Extended',
    'Applebot-Extended',
    'Bingbot',
]

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            { userAgent: '*', allow: '/' },
            ...aiCrawlers.map((userAgent) => ({ userAgent, allow: '/' })),
        ],
        sitemap: `${siteConfig.url}/sitemap.xml`,
        host: siteConfig.url,
    }
}
