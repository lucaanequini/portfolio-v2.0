'use client'

import Image from "next/image"
import { useTranslator } from "@/hooks/use-translator"

import { TechStack } from "./tech/tech-stack"

export const About = () => {
    const language = useTranslator(lg => lg.language)

    return (
        <>
            <div className="h-auto justify-center w-full px-5 flex flex-col lg:px-20 xl:px-40 lg:gap-y-10" id='bio'>
                <h2 className="font-bold text-3xl sm:text-5xl text-blue" data-aos='fade-right'>Bio</h2>
                <div className="flex flex-col gap-10 items-center justify-center pt-5 sm:flex-row xl:justify-between">
                    <div className="flex items-center w-60 h-60 sm:h-80 sm:w-80" data-aos='fade-right'>
                        <Image
                            src='/bio.jpg'
                            alt='Luca Anequini Antoniazzi'
                            height={200}
                            width={200}
                            layout='responsive'
                            className="rounded-full"
                        />
                    </div>
                    <div className="flex flex-col gap-y-5 sm:gap-y-10 sm:w-[40%] xl:w-[60%]" data-aos='fade-left'>
                        <p className="text-justify">
                            {language === 'en' ?
                                <>
                                    I&apos;m <span className="text-blue font-bold">Luca Anequini Antoniazzi</span>, a <span className="text-blue font-bold">Software Engineer</span> at <span className="text-blue font-bold">Robotec Solutions</span> from São Paulo, Brazil, with a degree in <span className="text-blue font-bold">Computer Science</span> from FEI. At Robotec I build distributed systems with <span className="text-blue font-bold">C#, .NET and Blazor</span> to control and monitor autonomous robots, with real-time communication through <span className="text-blue font-bold">SignalR</span>.
                                </>
                                :
                                <>
                                    Sou <span className="text-blue font-bold">Luca Anequini Antoniazzi</span>, <span className="text-blue font-bold">Engenheiro de Software</span> na <span className="text-blue font-bold">Robotec Solutions</span>, de São Paulo, SP, e formado em <span className="text-blue font-bold">Ciência da Computação</span> pela FEI. Na Robotec desenvolvo sistemas distribuídos com <span className="text-blue font-bold">C#, .NET e Blazor</span> para controle e monitoramento de robôs autônomos, com comunicação em tempo real via <span className="text-blue font-bold">SignalR</span>.
                                </>
                            }
                        </p>
                        <p className="text-justify">
                            {language === 'en' ?
                                <>
                                    As a <span className="text-blue font-bold">freelancer</span>, I build websites, web platforms, apps and automations with <span className="text-blue font-bold">React, Next.js, TypeScript, Go and PostgreSQL</span>, from gathering requirements to deployment. If you have a project in mind, <span className="text-blue font-bold">get in touch</span>.
                                </>
                                :
                                <>
                                    Como <span className="text-blue font-bold">freelancer</span>, desenvolvo sites, plataformas web, apps e automações com <span className="text-blue font-bold">React, Next.js, TypeScript, Go e PostgreSQL</span>, do levantamento de requisitos ao deploy. Se você tem um projeto em mente, <span className="text-blue font-bold">entre em contato</span>.
                                </>
                            }
                        </p>
                    </div>
                </div>
                <div className="mt-14 sm:mt-0">
                    <TechStack />
                </div>
            </div >
        </>
    )
}