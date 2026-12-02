'use client'

import { useTranslator } from "@/hooks/use-translator"
import { hero, pick } from "@/constants/content"

import { Button } from "@/components/ui/button"

export const TitleSection = () => {
    const language = useTranslator(lg => lg.language)
    return (
        <div className="flex flex-col gap-y-5 items-center justify-center my-auto px-5" data-aos='fade-up'>
            <p className="text-lg bg-light-blue px-5 rounded-full text-center">{pick(hero.role, language)}</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-center text-blue">Luca Antoniazzi</h1>
            <p className="text-lg sm:text-xl text-center max-w-2xl">{pick(hero.tagline, language)}</p>
            <div className="flex flex-wrap gap-3 justify-center">
                <a href="#contact">
                    <Button variant='blue'>{pick(hero.cta, language)}</Button>
                </a>
                <a href="#services">
                    <Button variant='ghostBlue'>{pick(hero.secondary, language)}</Button>
                </a>
            </div>
        </div>
    )
}
