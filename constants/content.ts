import type { Language } from '@/hooks/use-translator'

type Localized = { pt: string; en: string }

export const pick = (text: Localized, language: Language) =>
    language === 'en' ? text.en : text.pt

export const hero = {
    role: { pt: 'Engenheiro de Software', en: 'Software Engineer' },
    tagline: {
        pt: 'Crio sites, plataformas web, apps e automações sob medida para o seu negócio.',
        en: 'I build custom websites, web platforms, apps and automations for your business.',
    },
    cta: { pt: 'Pedir orçamento', en: 'Get a quote' },
    secondary: { pt: 'Ver serviços', en: 'See services' },
}

export type Service = {
    id: string
    name: Localized
    description: Localized
}

// Keep these in sync with what Luca actually delivers: they feed the visible
// Services section, the JSON-LD OfferCatalog and llms.txt.
export const services: Service[] = [
    {
        id: 'websites',
        name: { pt: 'Sites e landing pages', en: 'Websites and landing pages' },
        description: {
            pt: 'Sites institucionais, portfólios e landing pages rápidos, responsivos e preparados para aparecer no Google e em buscas com IA.',
            en: 'Business websites, portfolios and landing pages that are fast, responsive and ready to show up on Google and in AI search.',
        },
    },
    {
        id: 'platforms',
        name: { pt: 'Plataformas e sistemas web', en: 'Web platforms and systems' },
        description: {
            pt: 'SaaS, painéis administrativos, dashboards e sistemas internos com login, permissões e banco de dados.',
            en: 'SaaS products, admin panels, dashboards and internal systems with login, permissions and a database.',
        },
    },
    {
        id: 'apps',
        name: { pt: 'Aplicativos', en: 'Apps' },
        description: {
            pt: 'Aplicativos web que funcionam no computador e no celular, com área do cliente, pagamentos (Stripe, Mercado Pago) e painel de gestão.',
            en: 'Web apps that work on desktop and mobile, with a customer area, payments (Stripe, Mercado Pago) and a management panel.',
        },
    },
    {
        id: 'automations',
        name: { pt: 'Automações e integrações', en: 'Automations and integrations' },
        description: {
            pt: 'Automação de tarefas repetitivas e integração entre sistemas, planilhas e serviços via APIs, para sua equipe ganhar tempo.',
            en: 'Automating repetitive tasks and connecting systems, spreadsheets and services through APIs, so your team saves time.',
        },
    },
    {
        id: 'apis',
        name: { pt: 'APIs e back-end', en: 'APIs and back-end' },
        description: {
            pt: 'APIs REST e back-ends com C#/.NET, Go ou Node.js e PostgreSQL, bem documentados e prontos para crescer.',
            en: 'REST APIs and back-ends with C#/.NET, Go or Node.js and PostgreSQL, well documented and ready to scale.',
        },
    },
    {
        id: 'realtime',
        name: { pt: 'Sistemas em tempo real', en: 'Real-time systems' },
        description: {
            pt: 'Monitoramento, controle e atualizações ao vivo com WebSocket e SignalR, a mesma tecnologia que uso no dia a dia com robôs autônomos.',
            en: 'Live monitoring, control and updates with WebSocket and SignalR, the same technology I use every day with autonomous robots.',
        },
    },
]

export type Faq = { question: Localized; answer: Localized }

// Shown on the page and mirrored in the FAQPage JSON-LD, so the text must match.
export const faqs: Faq[] = [
    {
        question: {
            pt: 'Você aceita projetos freelance?',
            en: 'Do you take on freelance projects?',
        },
        answer: {
            pt: 'Sim. Além do meu trabalho como Engenheiro de Software na Robotec Solutions, desenvolvo projetos freelance de sites, plataformas web, apps e automações, do levantamento de requisitos ao deploy.',
            en: 'Yes. Alongside my work as a Software Engineer at Robotec Solutions, I build freelance websites, web platforms, apps and automations, from gathering requirements to deployment.',
        },
    },
    {
        question: {
            pt: 'Que tipo de projeto você desenvolve?',
            en: 'What kind of projects do you build?',
        },
        answer: {
            pt: 'Sites e landing pages, plataformas SaaS, painéis administrativos e dashboards, aplicativos web com pagamentos, APIs e back-ends, automações e integrações entre sistemas, e sistemas em tempo real.',
            en: 'Websites and landing pages, SaaS platforms, admin panels and dashboards, web apps with payments, APIs and back-ends, automations and system integrations, and real-time systems.',
        },
    },
    {
        question: {
            pt: 'Você atende clientes de fora de São Paulo ou do exterior?',
            en: 'Do you work with clients outside São Paulo or abroad?',
        },
        answer: {
            pt: 'Sim. Trabalho de forma remota com clientes de todo o Brasil e do exterior, com atendimento em português e inglês.',
            en: 'Yes. I work remotely with clients across Brazil and abroad, in Portuguese and English.',
        },
    },
    {
        question: {
            pt: 'Quais tecnologias você usa?',
            en: 'Which technologies do you use?',
        },
        answer: {
            pt: 'C#, .NET e Blazor, React, Next.js e TypeScript, Go, Node.js, Python e PostgreSQL, com deploy na Vercel ou na infraestrutura do cliente. A escolha depende do que faz mais sentido para o projeto.',
            en: 'C#, .NET and Blazor, React, Next.js and TypeScript, Go, Node.js, Python and PostgreSQL, deployed on Vercel or on the client\'s infrastructure. The choice depends on what fits the project best.',
        },
    },
    {
        question: {
            pt: 'Como peço um orçamento?',
            en: 'How do I get a quote?',
        },
        answer: {
            pt: 'Preencha o formulário de contato deste site contando sua ideia, ou me chame no LinkedIn ou no WhatsApp. Respondo com as próximas etapas e uma proposta.',
            en: 'Fill out the contact form on this site with your idea, or message me on LinkedIn or WhatsApp. I\'ll reply with the next steps and a proposal.',
        },
    },
]
