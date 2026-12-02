'use client'

import { useTranslator } from "@/hooks/use-translator"
import { services, pick } from "@/constants/content"

export const ServicesSection = () => {
    const language = useTranslator(lg => lg.language)

    return (
        <section className="h-auto flex flex-col justify-center px-5 lg:px-20 xl:px-40 mb-40" id="services">
            <h2 className="font-bold text-3xl sm:text-5xl text-blue" data-aos='fade-right'>
                {language === 'en' ? 'Services' : 'Serviços'}
            </h2>
            <p className="pt-5 text-justify" data-aos='fade-right'>
                {language === 'en'
                    ? 'Have an idea, a business process to speed up or a system to build? I take projects from the first conversation to deployment, working remotely with clients in Brazil and abroad.'
                    : 'Tem uma ideia, um processo para agilizar ou um sistema para construir? Eu cuido do projeto da primeira conversa até o deploy, de forma remota, para clientes do Brasil e do exterior.'}
            </p>
            <div className="grid gap-5 pt-10 sm:grid-cols-2 xl:grid-cols-3" data-aos='zoom-out'>
                {services.map((service) => (
                    <article key={service.id} className="border border-blue rounded-xl p-5 flex flex-col gap-y-3">
                        <h3 className="font-semibold text-xl text-blue">{pick(service.name, language)}</h3>
                        <p>{pick(service.description, language)}</p>
                    </article>
                ))}
            </div>
            <div className="flex justify-center pt-10">
                <a href="#contact" className="font-semibold text-blue border-b-2 border-blue hover:text-blue/70 transition duration-300">
                    {language === 'en' ? 'Tell me about your project' : 'Me conte sobre o seu projeto'}
                </a>
            </div>
        </section>
    )
}
