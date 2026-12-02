'use client'

import { useTranslator } from "@/hooks/use-translator"

import Link from "next/link"

import { Button } from "./ui/button"

import { LinkedInLogoIcon, ChatBubbleIcon, DownloadIcon } from "@radix-ui/react-icons"

import { Forms } from "./forms"

import { toast } from "sonner"

export const ContactSection = () => {
    const language = useTranslator(lg => lg.language)

    const handleDownloadClick = () => {
        toast.success(language === 'en' ? 'Download started!' : 'Download iniciado!')
    }

    return (
        <>
            <div className="mb-40 lg:mb-48" id="contact" />
            <div className="h-auto sm:h-[70vh]" data-aos='fade-right'>
                <div className="flex flex-col gap-10 sm:gap-32 px-5 lg:px-20 xl:px-40">
                    <h2 className="font-bold text-3xl sm:text-5xl text-blue">
                        {language === 'en' ? 'Contact' : 'Contato'}
                    </h2>
                    <div className="flex flex-col sm:items-center gap-10 sm:grid grid-cols-2 lg:gap-20 xl:gap-32">
                        <div className="flex flex-col gap-y-5">
                            <p className="font-semibold text-2xl sm:text-3xl">
                                {language === 'en' ? "Let's work together!" : 'Vamos trabalhar juntos!'}
                            </p>
                            <p className="text-justify">
                                {language === 'en' ?
                                    "Need a website, a web platform, an app or an automation? Tell me about your project in this form and I'll get back to you with the next steps. You can also message me on LinkedIn or WhatsApp below."
                                    :
                                    'Precisa de um site, uma plataforma web, um app ou uma automação? Me conte sobre o seu projeto neste formulário e eu retorno com os próximos passos. Se preferir, me chame no LinkedIn ou no WhatsApp abaixo.'
                                }
                            </p>
                            <p>
                                {language === 'en' ? "Thanks, hope to talk soon!" : 'Obrigado, até breve!'}
                            </p>
                            <div className="flex flex-col sm:flex-row gap-x-3 gap-y-2 items-center">
                                <div className="flex gap-x-3">
                                    <Link href='https://www.linkedin.com/in/luca-anequini-antoniazzi/' target="_blank" aria-label="LinkedIn">
                                        <Button variant='blue'><LinkedInLogoIcon className='w-6 h-6' /></Button>
                                    </Link>
                                    <Link href='https://wa.me/5511942948562' target='_blank' aria-label="WhatsApp">
                                        <Button variant='blue'><ChatBubbleIcon className='w-6 h-6' /></Button>
                                    </Link>
                                </div>
                                <div>
                                    <Button variant='blue'>
                                        <a href='/cv.pdf'
                                            download={'Currículo-Luca-Antoniazzi.pdf'}
                                            onClick={() => handleDownloadClick()}
                                            className="flex gap-x-2 items-center"
                                        >
                                            {language === 'en' ? 'Download CV' : 'Baixar Currículo'}
                                            <DownloadIcon className="h-6 w-6" />
                                        </a>
                                    </Button>
                                </div>

                            </div>
                        </div>
                        <Forms />
                    </div>
                </div>
            </div>
        </>
    )
}