export type Language = 'pt' | 'en'

type Text = Record<Language, string>

export type Project = {
    name: string
    kind: Text
    tools: string
    // One line per scroll beat, said beside the screens while the case is pinned
    notes: Record<Language, string[]>
    host: string | null
    // What the window and the phone show on each beat, one entry per note, always the same screen of the product.
    // A new pair cuts in; `turn` makes the phone flip round to it instead, kept to one beat so the motion stays rare
    screens: { desktop?: string; phone: string; turn?: boolean }[]
    link: string | null
    github: string | null
    // Still being built: says so where the link would be
    building?: boolean
    // The panel colour, a pastel of the product's own
    tone: string
    // The product's own colour, for the light that drifts across a main project's panel
    glow?: string
    // Older work, shown as a card in the row under the main projects, its first screen in the same window and phone
    card?: boolean
}

export const projects: Project[] = [
    {
        name: 'Ion Prop',
        kind: { pt: 'Mesa proprietária', en: 'Prop trading firm' },
        tools: 'Next.js · Go · CockroachDB',
        notes: {
            pt: ['Do cadastro à compra do plano, num fluxo só.', 'Depois, o trader acompanha carteira, desempenho e conquistas.', 'Por trás, um admin cuida de saques, cupons e nota fiscal.'],
            en: ['From sign-up to buying a plan, in one flow.', 'Then the trader follows wallet, performance and achievements.', 'Behind it, an admin handles withdrawals, coupons and invoices.'],
        },
        host: 'ionprop.com.br',
        screens: [
            { desktop: '/work/ion-register.jpg', phone: '/work/ion-register-phone.jpg' },
            { desktop: '/work/ion-login.jpg', phone: '/work/ion-login-phone.jpg', turn: true },
            { desktop: '/work/ion-login.jpg', phone: '/work/ion-login-phone.jpg' },
        ],
        link: null,
        github: null,
        tone: '#d9def0',
        glow: '#4f6bd8',
    },
    {
        name: 'VetSolo',
        kind: { pt: 'Gestão para veterinários', en: 'Practice software for vets' },
        tools: '.NET · Blazor · MAUI · PostgreSQL',
        notes: {
            pt: ['Para quem atende em casa: o dia vira um roteiro de visitas.', 'A consulta gravada vira um rascunho de prontuário, que o veterinário revisa antes de salvar.', 'Web, Android e iOS numa base .NET só, com os dados de cada conta isolados no banco.'],
            en: ['For vets who work house calls: the day becomes a route of visits.', 'A recorded visit becomes a draft record, and the vet reviews it before saving.', 'Web, Android and iOS on one .NET codebase, with each account’s data isolated in the database.'],
        },
        host: null,
        screens: [{ phone: '/work/vetsolo-today-phone.jpg' }, { phone: '/work/vetsolo-scribe-phone.jpg' }, { phone: '/work/vetsolo-today-phone.jpg' }],
        link: 'https://www.vetsolo.com.br/',
        github: null,
        tone: '#f5dccb',
        glow: '#f07a4a',
    },
    {
        name: 'VetSolo LP',
        kind: { pt: 'Site de lançamento do VetSolo', en: 'VetSolo launch site' },
        tools: 'React · Vite · GSAP · Lenis',
        notes: {
            pt: ['O site que vende o VetSolo: o app aparece no celular, na casa do tutor.', 'Cada recurso com a sua tela, da agenda ao estoque.', 'Uma demo do WhatsApp: a mensagem vira o fechamento da visita.'],
            en: ['The site that sells VetSolo: the app shows up on a phone, in the client’s home.', 'Each feature with its own screen, from the schedule to the stock.', 'A WhatsApp demo: the message becomes the closing of the visit.'],
        },
        host: 'vetsolo.com.br',
        screens: [
            { desktop: '/work/vetsolo-lp-hero.jpg', phone: '/work/vetsolo-lp-hero-phone.jpg' },
            { desktop: '/work/vetsolo-lp-features.jpg', phone: '/work/vetsolo-lp-features-phone.jpg' },
            { desktop: '/work/vetsolo-lp-whatsapp.jpg', phone: '/work/vetsolo-lp-whatsapp-phone.jpg' },
        ],
        link: 'https://www.vetsolo.com.br/',
        github: null,
        tone: '#fbd3c0',
        glow: '#ff6b3d',
    },
    {
        name: 'Naur',
        kind: { pt: 'Construção e decoração em madeira', en: 'Timber building and interiors' },
        tools: 'Next.js · GSAP · Resend',
        notes: {
            pt: ['Um ambiente em concreto pergunta o que está faltando.', 'O scroll responde: a madeira toma conta da sala.', 'Depois, as obras por categoria e um orçamento que chega direto no e-mail.'],
            en: ['A concrete room asks what is missing.', 'Scrolling answers: wood takes over the room.', 'Then the work by category, and a quote request that lands straight in the inbox.'],
        },
        host: 'naurmadeiras.com.br',
        screens: [
            { desktop: '/work/naur-concrete.jpg', phone: '/work/naur-concrete-phone.jpg' },
            { desktop: '/work/naur-wood.jpg', phone: '/work/naur-wood-phone.jpg', turn: true },
            { desktop: '/work/naur-pergola.jpg', phone: '/work/naur-pergola-phone.jpg' },
        ],
        link: null,
        github: null,
        building: true,
        tone: '#ecdcc6',
        glow: '#c89d68',
    },
    {
        name: 'BAV',
        kind: { pt: 'Veterinária de equinos', en: 'Equine veterinary practice' },
        tools: 'Next.js · Lenis · Resend',
        notes: {
            pt: ['Site de um veterinário que atende cavalos no campo.', 'Cada serviço contado pelo seu caso: reprodução, diagnóstico e emergência.', 'Depoimentos de quem voltou, e um contato que chega direto no e-mail.'],
            en: ['Site for a vet who treats horses out in the field.', 'Each service told through its case: breeding, diagnostics and emergencies.', 'Reviews from clients who came back, and a contact form that lands straight in the inbox.'],
        },
        host: 'bavet.com.br',
        screens: [
            { desktop: '/work/bav-hero.jpg', phone: '/work/bav-hero-phone.jpg' },
            { desktop: '/work/bav-emergency.jpg', phone: '/work/bav-emergency-phone.jpg' },
            { desktop: '/work/bav-reviews.jpg', phone: '/work/bav-reviews-phone.jpg' },
        ],
        link: 'https://www.bavet.com.br/',
        github: null,
        tone: '#e2ddd6',
        glow: '#8c8579',
    },
]

export type Stop = {
    // Decimal years that place the stop on the ruler; `to: null` is still going
    from: number
    to: number | null
    role: Text
    where: Text
    // The short name under its bar on the ruler
    tag: Text
    body: Text
    tools: string[]
    // The bar's colour
    tone: string
}

// Oldest first, like the ruler reads
export const stops: Stop[] = [
    {
        from: 2022.1,
        to: 2025.95,
        role: { pt: 'Ciência da Computação', en: 'Computer Science' },
        where: { pt: 'Centro Universitário FEI, São Bernardo do Campo', en: 'Centro Universitário FEI, São Bernardo do Campo' },
        tag: { pt: 'FEI', en: 'FEI' },
        body: {
            pt: 'Bacharelado. A base de tudo: algoritmos, estruturas de dados, bancos de dados e engenharia de software.',
            en: 'Bachelor’s degree. The ground under everything: algorithms, data structures, databases and software engineering.',
        },
        tools: ['C', 'Java', 'Python'],
        tone: '#2b7bbf',
    },
    {
        from: 2024,
        to: 2024.99,
        role: { pt: 'Cursos e certificados', en: 'Courses and certificates' },
        where: { pt: 'OneBitCode e Alura', en: 'OneBitCode and Alura' },
        tag: { pt: 'Cursos', en: 'Courses' },
        body: {
            pt: 'Fora da faculdade: a formação FullStack JavaScript, as imersões de Front-End e Python e análise de dados com MongoDB e Pandas.',
            en: 'Outside university: the FullStack JavaScript programme, the Front-End and Python immersions, and data analysis with MongoDB and Pandas.',
        },
        tools: ['JavaScript', 'React', 'Node.js', 'Python', 'MongoDB'],
        tone: '#e8a317',
    },
    {
        from: 2024.58,
        to: 2025.08,
        role: { pt: 'Estagiário em engenharia de software', en: 'Software engineering intern' },
        where: { pt: 'Robotec Solutions, São Paulo', en: 'Robotec Solutions, São Paulo' },
        tag: { pt: 'Estágio', en: 'Intern' },
        body: {
            pt: 'Aplicações web em C#, Blazor e .NET e APIs REST, da modelagem ao versionamento, com revisão de código e entregas contínuas.',
            en: 'Web apps in C#, Blazor and .NET and REST APIs, from modelling to versioning, with code review and continuous delivery.',
        },
        tools: ['C#', '.NET', 'Blazor', 'APIs REST', 'Git'],
        tone: '#ffa27a',
    },
    {
        from: 2025,
        to: null,
        role: { pt: 'Desenvolvedor freelancer', en: 'Freelance developer' },
        where: { pt: 'Clientes próprios', en: 'Own clients' },
        tag: { pt: 'Freelance', en: 'Freelance' },
        body: {
            pt: 'Plataformas para mesas de trade, como a Ion Prop e a SmartProp, dashboards financeiros e sistemas administrativos, de ponta a ponta: do levantamento de requisitos ao deploy e à manutenção.',
            en: 'Platforms for prop trading firms, like Ion Prop and SmartProp, financial dashboards and admin systems, end to end: from gathering requirements to deploy and upkeep.',
        },
        tools: ['React', 'TypeScript', 'Go', 'PostgreSQL', 'Node.js'],
        tone: '#1a9e8f',
    },
    {
        from: 2025.08,
        to: null,
        role: { pt: 'Engenheiro de software', en: 'Software engineer' },
        where: { pt: 'Robotec Solutions, São Paulo', en: 'Robotec Solutions, São Paulo' },
        tag: { pt: 'Robotec', en: 'Robotec' },
        body: {
            pt: 'Sistemas distribuídos em C#, .NET e Blazor que controlam e monitoram robôs autônomos em ambientes reais, em tempo real via SignalR. Também construo os agentes de IA embarcados nos robôs, com Semantic Kernel, Azure OpenAI e RAG sobre o Azure Cosmos DB.',
            en: 'Distributed systems in C#, .NET and Blazor that control and monitor autonomous robots in real environments, in real time over SignalR. I also build the AI agents that run on the robots, with Semantic Kernel, Azure OpenAI and RAG over Azure Cosmos DB.',
        },
        tools: ['C#', '.NET', 'Blazor', 'SignalR', 'Semantic Kernel', 'Azure OpenAI', 'Cosmos DB'],
        tone: '#ff5a1f',
    },
    {
        from: 2026.67,
        to: 2027.5,
        role: { pt: 'MBA em Modern Software Engineering', en: 'MBA in Modern Software Engineering' },
        where: { pt: 'FIAP, São Paulo', en: 'FIAP, São Paulo' },
        tag: { pt: 'FIAP', en: 'FIAP' },
        body: {
            pt: 'Arquitetura de software, sistemas modernos e escaláveis, cloud, DevOps e inteligência artificial aplicada à engenharia de software.',
            en: 'Software architecture, modern and scalable systems, cloud, DevOps and artificial intelligence applied to software engineering.',
        },
        tools: ['Cloud', 'DevOps'],
        tone: '#e0457b',
    },
]

export const certificates = [
    { title: 'FullStack JavaScript', issuer: 'OneBitCode', year: '2024', link: 'https://drive.google.com/file/d/19TFwDDZYSgUmGUsXQf2qjwtuLsUNduO4/view?usp=sharing' },
    { title: { pt: 'Imersão Front-End', en: 'Front-End Immersion' }, issuer: 'Alura', year: '2024', link: 'https://drive.google.com/file/d/1VfiMtlvFVYWRsjdzRba5qjsL_2iRM0ig/view?usp=sharing' },
    { title: { pt: 'Imersão Python', en: 'Python Immersion' }, issuer: 'Alura', year: '2024', link: 'https://drive.google.com/file/d/1Oe-a8WaKRMQxG3Hbukx_f6ZP6Yq0-Rcm/view?usp=sharing' },
]

export const links = {
    email: 'lucanequini@gmail.com',
    linkedin: 'https://www.linkedin.com/in/luca-anequini-antoniazzi/',
    github: 'https://github.com/lucaanequini',
    cv: '/cv.pdf',
}

export const copy = {
    pt: {
        nav: { work: 'Trabalho', services: 'Serviços', about: 'Sobre', path: 'Trajetória', contact: 'Contato', switch: 'EN', switchLabel: 'Read in English', menu: 'Menu', close: 'Fechar', label: 'Navegação' },
        hero: {
            name: 'Luca Anequini',
            lead1: 'Desenvolvedor full-stack.',
            lead2: 'Interfaces, sistemas e tudo entre eles.',
            // The first word of lead2 cycles through these; the rest of the line stays
            cycle: ['Interfaces', 'APIs', 'Bancos', 'Deploys'],
            lead2Rest: ', sistemas e tudo entre eles.',
            talk: 'Fale comigo',
            action: 'Ver trabalho',
        },
        work: { title: 'O que eu construí', title1: 'O que eu', title2: 'construí', open: 'Ver projeto', code: 'Ver código', building: 'Em desenvolvimento', screens: 'Telas de' },
        about: {
            title1: 'Sobre',
            title2: 'mim',
            portraitAlt: 'Retrato de Luca Anequini sorrindo, de camiseta preta',
            lead1: 'Trabalho nas duas pontas de um produto,',
            lead2: 'então você fala com uma pessoa só.',
            body: [
                'Sou o Luca, desenvolvedor full-stack. Me formei em Ciência da Computação na FEI e hoje trabalho na Robotec Solutions com .NET, Blazor e sistemas distribuídos.',
                'Também construo produtos do zero, como a plataforma da Ion Prop e o VetSolo. Gosto de pegar um problema de negócio e entregar a solução inteira: a tela, a API, o banco e o deploy.',
            ],
            facts: [
                { label: 'Hoje', value: 'Engenheiro de software na Robotec Solutions' },
                { label: 'Formação', value: 'Ciência da Computação, Centro Universitário FEI, 2025' },
                { label: 'Idiomas', value: 'Português, inglês, espanhol e alemão (A2/B1)' },
            ],
            certsTitle: 'Certificados',
            cv: 'Baixar currículo',
        },
        path: {
            title1: 'Até',
            title2: 'aqui',
            lead1: 'Da sala de aula',
            lead2: 'ao código em produção.',
            now: 'hoje',
            newer: 'Mais recente',
            older: 'Mais antigo',
            ruler: 'Linha do tempo',
            also: 'Ao mesmo tempo:',
        },
        services: {
            title: 'Como posso ajudar',
            lead1: 'Sites, plataformas, apps e automações,',
            lead2: 'feitos para serem achados no Google e recomendados pelas IAs.',
            items: [
                { featured: true, name: 'Otimização para IA (GEO)', body: 'Seu site pronto para as buscas com IA: dados estruturados, conteúdo que as IAs conseguem ler e citar, llms.txt e SEO técnico, para a sua empresa aparecer quando alguém pede uma recomendação.' },
                { name: 'Landing pages e sites', body: 'Landing pages e sites rápidos, com animação e cuidado de design, como o da BAV e o do VetSolo. Já saem otimizados para o Google e para serem recomendados pelo ChatGPT, Gemini e Perplexity.' },
                { name: 'Plataformas e SaaS', body: 'Sistemas web com login, planos, pagamentos e painel administrativo, como a plataforma da Ion Prop.' },
                { name: 'Apps web e mobile', body: 'Aplicativos para web, Android e iOS numa base só, como o VetSolo, feito em .NET MAUI.' },
                { name: 'Automações e integrações', body: 'Tarefas repetitivas viram processos automáticos, e seus sistemas, planilhas e serviços passam a conversar por APIs.' },
                { name: 'Agentes de IA', body: 'Assistentes e agentes com IA ligados aos seus dados, com Azure OpenAI, Semantic Kernel e RAG, o que construo hoje para robôs autônomos.' },
                { name: 'APIs e sistemas em tempo real', body: 'Back-ends em .NET, Go ou Node.js com PostgreSQL, e painéis que atualizam ao vivo via SignalR e WebSocket.' },
            ],
            faqTitle: 'Perguntas frequentes',
            faqs: [
                { q: 'Você aceita projetos freelance?', a: 'Sim. Além do meu trabalho como engenheiro de software na Robotec Solutions, desenvolvo projetos para clientes próprios desde 2025, de ponta a ponta: do levantamento de requisitos ao deploy e à manutenção.' },
                { q: 'Que tipo de projeto você faz?', a: 'Landing pages e sites, plataformas web e SaaS, apps web e mobile, APIs, automações, integrações entre sistemas, agentes de IA e otimização de sites para buscas com IA.' },
                { q: 'Você otimiza sites para aparecer nas respostas do ChatGPT e de outras IAs?', a: 'Sim. Além do SEO para o Google, faço a otimização para IA (GEO): dados estruturados, conteúdo claro sobre o que a empresa faz, perguntas frequentes e llms.txt, para que ChatGPT, Gemini, Claude e Perplexity entendam o seu negócio e possam recomendá-lo. Faço isso em sites novos e em sites que já existem.' },
                { q: 'Você atende fora de São Paulo e no exterior?', a: 'Sim. Trabalho de forma remota com clientes de todo o Brasil e de fora, em português ou em inglês.' },
                { q: 'Com quais tecnologias você trabalha?', a: 'React, Next.js e TypeScript no front-end; C#, .NET, Go e Node.js no back-end; PostgreSQL e outros bancos; .NET MAUI para apps; Azure OpenAI e Semantic Kernel para IA. A escolha segue o que o projeto pede.' },
                { q: 'Como peço um orçamento?', a: 'Me mande um e-mail contando a sua ideia, ou me chame no LinkedIn. Eu respondo com as próximas etapas e uma proposta.' },
            ],
        },
        contact: {
            lead: 'Tem um produto para tirar do papel? Me escreve.',
        },
        footer: { what: 'Luca Anequini, desenvolvedor full-stack', nav: 'Rodapé' },
    },
    en: {
        nav: { work: 'Work', services: 'Services', about: 'About', path: 'Experience', contact: 'Contact', switch: 'PT', switchLabel: 'Ler em português', menu: 'Menu', close: 'Close', label: 'Navigation' },
        hero: {
            name: 'Luca Anequini',
            lead1: 'Full-stack developer.',
            lead2: 'Interfaces, systems and everything between.',
            cycle: ['Interfaces', 'APIs', 'Databases', 'Deploys'],
            lead2Rest: ', systems and everything between.',
            talk: 'Talk to me',
            action: 'See the work',
        },
        work: { title: 'Things I built', title1: 'Things I', title2: 'built', open: 'View project', code: 'View code', building: 'In progress', screens: 'Screens of' },
        about: {
            title1: 'About',
            title2: 'me',
            portraitAlt: 'Portrait of Luca Anequini smiling, in a black T-shirt',
            lead1: 'I work on both ends of a product,',
            lead2: 'so you only ever talk to one person.',
            body: [
                'I’m Luca, a full-stack developer. I graduated in Computer Science at FEI and now work at Robotec Solutions on .NET, Blazor and distributed systems.',
                'I also build products from scratch, like the Ion Prop platform and VetSolo. I like taking a business problem and shipping the whole answer: the screen, the API, the database and the deploy.',
            ],
            facts: [
                { label: 'Now', value: 'Software engineer at Robotec Solutions' },
                { label: 'Education', value: 'Computer Science, Centro Universitário FEI, 2025' },
                { label: 'Languages', value: 'Portuguese, English, Spanish and German (A2/B1)' },
            ],
            certsTitle: 'Certificates',
            cv: 'Download CV',
        },
        path: {
            title1: 'So',
            title2: 'far',
            lead1: 'From the classroom',
            lead2: 'to code in production.',
            now: 'now',
            newer: 'Newer',
            older: 'Older',
            ruler: 'Timeline',
            also: 'At the same time:',
        },
        services: {
            title: 'How I can help',
            lead1: 'Websites, platforms, apps and automations,',
            lead2: 'built to be found on Google and recommended by AI.',
            items: [
                { featured: true, name: 'AI search optimisation (GEO)', body: 'Your site ready for AI search: structured data, content AI engines can read and quote, llms.txt and technical SEO, so your business shows up when someone asks for a recommendation.' },
                { name: 'Landing pages and websites', body: 'Fast landing pages and websites with motion and design care, like the BAV and VetSolo sites. They ship optimised for Google and for being recommended by ChatGPT, Gemini and Perplexity.' },
                { name: 'Platforms and SaaS', body: 'Web systems with login, plans, payments and an admin panel, like the Ion Prop platform.' },
                { name: 'Web and mobile apps', body: 'Apps for web, Android and iOS on one codebase, like VetSolo, built with .NET MAUI.' },
                { name: 'Automations and integrations', body: 'Repetitive tasks become automatic processes, and your systems, spreadsheets and services talk to each other through APIs.' },
                { name: 'AI agents', body: 'AI assistants and agents connected to your data, with Azure OpenAI, Semantic Kernel and RAG, what I build today for autonomous robots.' },
                { name: 'APIs and real-time systems', body: 'Back-ends in .NET, Go or Node.js with PostgreSQL, and dashboards that update live over SignalR and WebSocket.' },
            ],
            faqTitle: 'Questions',
            faqs: [
                { q: 'Do you take on freelance projects?', a: 'Yes. Alongside my work as a software engineer at Robotec Solutions, I have built projects for my own clients since 2025, end to end: from gathering requirements to deploy and upkeep.' },
                { q: 'What kind of projects do you build?', a: 'Landing pages and websites, web platforms and SaaS, web and mobile apps, APIs, automations, system integrations, AI agents and AI search optimisation.' },
                { q: 'Can you make my site show up in ChatGPT and other AI answers?', a: 'Yes. Beyond SEO for Google, I do AI search optimisation (GEO): structured data, clear content about what the business does, FAQs and llms.txt, so ChatGPT, Gemini, Claude and Perplexity understand your business and can recommend it. I do it on new sites and on existing ones.' },
                { q: 'Do you work with clients outside São Paulo and abroad?', a: 'Yes. I work remotely with clients across Brazil and abroad, in Portuguese or English.' },
                { q: 'Which technologies do you use?', a: 'React, Next.js and TypeScript on the front end; C#, .NET, Go and Node.js on the back end; PostgreSQL and other databases; .NET MAUI for apps; Azure OpenAI and Semantic Kernel for AI. The choice follows what the project needs.' },
                { q: 'How do I get a quote?', a: 'Send me an email about your idea, or message me on LinkedIn. I will reply with the next steps and a proposal.' },
            ],
        },
        contact: {
            lead: 'Got a product to get off the ground? Write to me.',
        },
        footer: { what: 'Luca Anequini, full-stack developer', nav: 'Footer' },
    },
}
