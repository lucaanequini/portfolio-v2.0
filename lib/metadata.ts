import type { Metadata, Viewport } from "next";

import type { Language } from "@/constants/content";
import { meta, site } from "@/lib/site";

export const viewport: Viewport = {
  themeColor: "#f5f2ed",
};

export function buildMetadata(language: Language): Metadata {
  const copy = meta[language];
  const other = meta[language === 'pt' ? 'en' : 'pt'];

  return {
    metadataBase: new URL(site.url),
    title: copy.title,
    description: copy.description,
    applicationName: site.name,
    keywords: copy.keywords,
    authors: [{ name: site.fullName, url: site.url }],
    creator: site.fullName,
    publisher: site.fullName,
    alternates: {
      canonical: copy.path,
      languages: { 'pt-BR': '/', en: '/en', 'x-default': '/' },
    },
    openGraph: {
      type: 'profile',
      url: copy.path,
      siteName: site.name,
      title: copy.title,
      description: copy.description,
      locale: copy.locale,
      alternateLocale: [other.locale],
      firstName: 'Luca',
      lastName: 'Anequini',
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.title,
      description: copy.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon.png', type: 'image/png', sizes: '512x512' },
      ],
      apple: '/apple-touch-icon.png',
    },
    category: 'technology',
  };
}
