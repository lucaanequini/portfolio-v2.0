'use client'

import { useTranslator } from "@/hooks/use-translator"
import { faqs, pick } from "@/constants/content"

export const FaqSection = () => {
    const language = useTranslator(lg => lg.language)

    return (
        <section className="h-auto flex flex-col justify-center px-5 lg:px-20 xl:px-40 mt-40" id="faq">
            <h2 className="font-bold text-3xl sm:text-5xl text-blue" data-aos='fade-right'>
                {language === 'en' ? 'FAQ' : 'Perguntas frequentes'}
            </h2>
            <div className="flex flex-col gap-y-3 pt-10" data-aos='fade-up'>
                {faqs.map((faq, index) => (
                    <details key={index} className="border-b border-blue py-3 group" open={index === 0}>
                        <summary className="cursor-pointer font-semibold text-lg text-blue list-none flex justify-between gap-x-5">
                            <h3>{pick(faq.question, language)}</h3>
                            <span className="group-open:rotate-45 transition duration-300">+</span>
                        </summary>
                        <p className="pt-3 text-justify">{pick(faq.answer, language)}</p>
                    </details>
                ))}
            </div>
        </section>
    )
}
