import type { MetadataRoute } from 'next'

import { site } from '@/lib/site'

// Search engines and AI answer engines (ChatGPT, Claude, Perplexity, Gemini, Apple) are all welcome:
// being quoted by them is the point of the GEO work
const aiAgents = [
    'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
    'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
    'PerplexityBot', 'Perplexity-User',
    'Google-Extended', 'Applebot-Extended', 'Bingbot',
]

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            { userAgent: '*', allow: '/' },
            ...aiAgents.map((userAgent) => ({ userAgent, allow: '/' })),
        ],
        sitemap: `${site.url}/sitemap.xml`,
        host: site.url,
    }
}
