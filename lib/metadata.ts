import type { Metadata, Viewport } from "next";

import { siteConfig } from "@/lib/site";
import type { Language } from "@/hooks/use-translator";

export const viewport: Viewport = {
    themeColor: '#ffffff',
};

// hreflang alternates shared by both language versions.
export const languageAlternates = {
    'pt-BR': '/',
    en: '/en',
    'x-default': '/',
};

export function buildMetadata(language: Language): Metadata {
    const copy = siteConfig.i18n[language];
    const other = siteConfig.i18n[language === 'en' ? 'pt-br' : 'en'];

    return {
        metadataBase: new URL(siteConfig.url),
        title: {
            default: copy.title,
            template: `%s | ${siteConfig.shortName}`,
        },
        description: copy.description,
        applicationName: `${siteConfig.shortName} Portfolio`,
        keywords: [...copy.keywords, ...siteConfig.keywords],
        authors: [{ name: siteConfig.name, url: siteConfig.url }],
        creator: siteConfig.name,
        publisher: siteConfig.name,
        alternates: {
            canonical: copy.path,
            languages: languageAlternates,
        },
        openGraph: {
            type: 'profile',
            url: copy.path,
            siteName: `${siteConfig.shortName} Portfolio`,
            title: copy.title,
            description: copy.description,
            locale: copy.locale,
            alternateLocale: [other.locale],
            firstName: 'Luca',
            lastName: 'Antoniazzi',
        },
        twitter: {
            card: 'summary_large_image',
            title: copy.title,
            description: copy.description,
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-image-preview': 'large',
                'max-snippet': -1,
                'max-video-preview': -1,
            },
        },
        icons: {
            icon: '/logo.svg'
        },
        category: 'technology',
    };
}
