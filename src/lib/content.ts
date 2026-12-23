import type { Locale } from "@components/language-toggle";

export type StackIconKey = "backend" | "frontend" | "ai" | "cloud";
export type ProjectVisualKey = "fisiolink" | "react-ai-agent";

export interface PortfolioContent {
  nav: {
    projects: string;
    experience: string;
    about: string;
    stack: string;
    contact: string;
    downloadResume: string;
    resumeHref: string;
    openMenu: string;
    menuTitle: string;
    menuDescription: string;
    toggleTheme: string;
    switchToDark: string;
    switchToLight: string;
  };
  brand: {
    name: string;
    role: string;
  };
  hero: {
    headline: string;
    description: string;
    primaryCta: string;
    portraitAlt: string;
    locationNote: string;
    focusNote: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    repoLabel: string;
    viewAllLabel: string;
    readReadmeLabel: string;
    liveDemoLabel: string;
    emptyDescription: string;
    updatedLabel: string;
    fallbackCategory: string;
    architectureShow: string;
    architectureHide: string;
    items: Array<{
      id: string;
      visual: ProjectVisualKey;
      imageSrc: string;
      imageAlt: string;
      category: string;
      title: string;
      description: string;
      stack: string[];
      href: string;
    }>;
  };
  projectsPage: {
    eyebrow: string;
    title: string;
    backHome: string;
    profileLabel: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    allLanguages: string;
    allTopics: string;
    sortLabel: string;
    sortRecent: string;
    sortStars: string;
    sortName: string;
    includeForks: string;
    hideForks: string;
    showingSingular: string;
    showingPlural: string;
    ofTotal: string;
    emptyTitle: string;
    emptyDescription: string;
    resetFilters: string;
    apiErrorTitle: string;
    apiErrorDescription: string;
    forkBadge: string;
    archivedBadge: string;
    openReadmeHint: string;
    openGitHubAria: string;
  };
  readmeModal: {
    eyebrow: string;
    loading: string;
    notFoundTitle: string;
    notFoundDescription: string;
    errorTitle: string;
    errorDescription: string;
    retry: string;
    close: string;
    openGitHub: string;
    openHomepage: string;
    starsLabel: string;
    forksLabel: string;
    updatedLabel: string;
    defaultDescription: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    roles: Array<{
      id: string;
      company: string;
      location: string;
      role: string;
      period: string;
      current?: boolean;
      summary: string;
      highlights: string[];
    }>;
    educationTitle: string;
    education: Array<{
      id: string;
      institution: string;
      program: string;
      period: string;
    }>;
  };
  about: {
    eyebrow: string;
    title: string;
    noteLabel: string;
    noteValue: string;
    paragraphs: string[];
  };
  stack: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{
      id: string;
      icon: StackIconKey;
      title: string;
      description: string;
      tools: string[];
    }>;
  };
  contact: {
    eyebrow: string;
    channels: {
      whatsapp: string;
      email: string;
    };
    title: string;
    description: string;
    whatsappInfo: {
      directLabel: string;
      directValue: string;
      directHref: string;
      responseLabel: string;
      responseValue: string;
    };
    emailInfo: {
      emailLabel: string;
      emailValue: string;
      emailHref: string;
      locationLabel: string;
      locationValue: string;
    };
    form: {
      nameLabel: string;
      namePlaceholder: string;
      contactLabel: string;
      contactPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      submitted: string;
      errors: {
        name: string;
        contact: string;
        message: string;
      };
    };
  };
  footer: {
    headline: string;
    navigationTitle: string;
    projectsTitle: string;
    contactTitle: string;
    linksTitle: string;
    copyright: string;
    resumeLabel: string;
  };
}

export const portfolioContent: Record<Locale, PortfolioContent> = {
  pt: {
    nav: {
      projects: "Projetos",
      experience: "Experiência",
      about: "Sobre",
      stack: "Stack",
      contact: "Contato",
      downloadResume: "Currículo",
      resumeHref:
        "https://drive.google.com/file/d/15p12pUQnC8RRMpiqZqmaiKY612wmKg6J/view?usp=sharing",
      openMenu: "Abrir menu de navegação",
      menuTitle: "Navegação",
      menuDescription: "Ir direto para uma seção do portfólio.",
      toggleTheme: "Alternar tema",
      switchToDark: "Ativar tema escuro",
      switchToLight: "Ativar tema claro",
    },
    brand: {
      name: "Marcos Paulo",
      role: "Desenvolvedor Full Stack",
    },
    hero: {
      headline: "Marcos Paulo Vimieiro",
      description:
        "Desenvolvedor Full Stack em Minas Gerais. Desde 2023 construo aplicações web com Node.js, Java e React, de SaaS a agentes de IA.",
      primaryCta: "Ver projetos",
      portraitAlt: "Retrato de estúdio de Marcos Paulo Vimieiro",
      locationNote: "Guiricema, MG",
      focusNote: "Node.js · Java · React · IA",
    },
    projects: {
      eyebrow: "Projetos",
      title: "Projetos recentes",
      description:
        "Os dois repositórios públicos mais recentes do meu GitHub, atualizados automaticamente a partir da API.",
      repoLabel: "Ver no GitHub",
      viewAllLabel: "Ver todos os projetos",
      readReadmeLabel: "Ler README",
      liveDemoLabel: "Acessar projeto",
      emptyDescription: "Sem descrição pública neste repositório.",
      updatedLabel: "Atualizado em",
      fallbackCategory: "Repositório",
      architectureShow: "Ver arquitetura",
      architectureHide: "Ocultar arquitetura",
      items: [
        {
          id: "fisiolink",
          visual: "fisiolink",
          imageSrc: "/projects/fisiolink-editorial.jpg",
          imageAlt:
            "Composição editorial representando o FisioLink com arcos em pedra, vidro laranja e dial escuro",
          category: "SaaS Full Stack",
          title: "FisioLink",
          description:
            "Plataforma completa para agendamento e controle de atendimentos clínicos. Construí o back-end em NestJS integrado ao Supabase, a interface web em Next.js e o pipeline de CI/CD com GitHub Actions publicando na Vercel.",
          stack: ["NestJS", "Next.js", "Supabase", "GitHub Actions", "Vercel"],
          href: "https://github.com/marcospaulov",
        },
        {
          id: "react-ai-doc-agent",
          visual: "react-ai-agent",
          imageSrc: "/projects/react-ai-agent-editorial.jpg",
          imageAlt:
            "Composição editorial representando o React AI Documentation Agent com lâminas de papel, vidro fumê e trilha luminosa",
          category: "Agente de IA",
          title: "React AI Documentation Agent",
          description:
            "Agente desenvolvido em Python com Gemini usando o paradigma ReAct e ferramentas para inspecionar arquivos, código-fonte e repositórios Git, automatizando a escrita de documentação técnica.",
          stack: ["Python", "Gemini", "ReAct", "RAG", "Git"],
          href: "https://github.com/marcospaulov",
        },
      ],
    },
    projectsPage: {
      eyebrow: "GitHub",
      title: "Projetos",
      backHome: "Voltar ao início",
      profileLabel: "Perfil no GitHub",
      searchPlaceholder: "Buscar por nome, descrição, linguagem ou tópico...",
      searchAriaLabel: "Buscar repositórios",
      allLanguages: "Todas",
      allTopics: "Todos os tópicos",
      sortLabel: "Ordenar por",
      sortRecent: "Recentes",
      sortStars: "Estrelas",
      sortName: "A-Z",
      includeForks: "Incluir forks",
      hideForks: "Ocultar forks",
      showingSingular: "repositório",
      showingPlural: "repositórios",
      ofTotal: "de",
      emptyTitle: "Nenhum repositório encontrado",
      emptyDescription:
        "Tente ajustar a busca ou limpar os filtros ativos para ver todos os projetos.",
      resetFilters: "Limpar filtros",
      apiErrorTitle: "Não foi possível carregar os repositórios agora",
      apiErrorDescription:
        "A API pública do GitHub não respondeu ou atingiu o limite temporário. Você pode acessar o perfil diretamente no GitHub.",
      forkBadge: "Fork",
      archivedBadge: "Arquivado",
      openReadmeHint: "Ler README",
      openGitHubAria: "Abrir repositório no GitHub",
    },
    readmeModal: {
      eyebrow: "README do repositório",
      loading: "Carregando README diretamente do GitHub...",
      notFoundTitle: "README indisponível",
      notFoundDescription:
        "Este repositório público ainda não possui um arquivo README.md publicado.",
      errorTitle: "Não foi possível carregar o README",
      errorDescription:
        "Ocorreu um erro temporário ao consultar a API do GitHub. Tente novamente ou abra o repositório diretamente.",
      retry: "Tentar novamente",
      close: "Fechar modal",
      openGitHub: "Ver no GitHub",
      openHomepage: "Acessar projeto",
      starsLabel: "estrelas",
      forksLabel: "forks",
      updatedLabel: "Atualizado em",
      defaultDescription: "Sem descrição pública neste repositório.",
    },
    experience: {
      eyebrow: "Experiência",
      title: "Experiência e formação",
      description:
        "Onde atuei na prática com desenvolvimento, automação e operação, junto da base acadêmica em engenharia de software.",
      roles: [
        {
          id: "certa-solucoes",
          company: "Certa Soluções",
          location: "Ubá, MG",
          role: "Desenvolvedor Full Stack",
          period: "Mai 2024 a Fev 2025",
          current: true,
          summary:
            "Atuação direta em rotinas críticas de backup, automação operacional e suporte técnico remoto para clientes corporativos.",
          highlights: [
            "Gerenciei e otimizei backups locais e remotos mantendo 100% de integridade dos dados e reduzindo em 30% o tempo de restauração em falhas.",
            "Criei scripts em PowerShell e Bash para automatizar execução e validação de backups, ganhando 40% de eficiência e reduzindo em 25% incidentes de perda de dados.",
            "Atendi chamados remotos para servidores, estações de trabalho e impressoras com mais de 90% de resolução no primeiro contato, coordenando visitas com a equipe interna.",
          ],
        },
        {
          id: "addebitare-capital",
          company: "Addebitare Capital S.A.",
          location: "São Paulo, SP",
          role: "Desenvolvedor Front-end",
          period: "Dez 2023 a Jan 2024",
          summary:
            "Desenvolvimento de duas aplicações web integradas ao back-end corporativo para cadastro, consulta e acompanhamento de documentos de clientes.",
          highlights: [
            "Implementei telas com React, TypeScript, Vite e Material UI conectadas a APIs REST para edição dinâmica e carregamento mais rápido no uso diário da operação.",
            "Estruturei formulários e validações com React Hook Form e Zod, padronizando o projeto com ESLint para cortar erros de entrada e retrabalho.",
          ],
        },
      ],
      educationTitle: "Formação acadêmica e idiomas",
      education: [
        {
          id: "puc-minas",
          institution: "PUC Minas",
          program: "Pós-graduação Lato Sensu em Engenharia de Software",
          period: "Abr 2025 a Abr 2026",
        },
        {
          id: "unifagoc",
          institution: "UNIFAGOC",
          program: "Bacharelado em Ciência da Computação",
          period: "Jan 2021 a Dez 2024",
        },
        {
          id: "english-live",
          institution: "English Live",
          program: "Formação contínua em Inglês",
          period: "Mar 2025 a Mar 2027",
        },
      ],
    },
    about: {
      eyebrow: "Sobre",
      title: "Um pouco sobre mim",
      noteLabel: "Base",
      noteValue: "Guiricema, Minas Gerais · Atuação remota",
      paragraphs: [
        "Sou o Marcos Paulo, desenvolvedor full stack de Guiricema, Minas Gerais. Desde 2023 venho concentrando meu trabalho em Node.js, Java e React, começando ainda durante a graduação em Ciência da Computação na UNIFAGOC.",
        "Trabalhar tanto com interfaces usadas todo dia pela operação, na Addebitare Capital, quanto com infraestrutura, scripts de backup e suporte na Certa Soluções me ensinou a valorizar software previsível. Prefiro código direto, bem validado e fácil de dar manutenção a soluções complicadas sem necessidade.",
        "Na pós-graduação em Engenharia de Software pela PUC Minas venho aprofundando arquitetura para sistemas single-tenant e multi-tenant, além de explorar projetos práticos unindo back-end, cloud e agentes de IA com Python e Gemini.",
      ],
    },
    stack: {
      eyebrow: "Stack",
      title: "Ferramentas e foco técnico",
      description:
        "As tecnologias que uso no dia a dia para tirar sistemas do papel e manter tudo estável em produção.",
      items: [
        {
          id: "backend",
          icon: "backend",
          title: "Back-end e arquitetura",
          description:
            "Construção de APIs e serviços em Node.js, NestJS e ecossistema JVM com Java, Kotlin e Spring para aplicações single-tenant e multi-tenant.",
          tools: ["Node.js", "NestJS", "Java", "Kotlin", "Spring", "REST"],
        },
        {
          id: "frontend",
          icon: "frontend",
          title: "Front-end e interfaces",
          description:
            "Interfaces organizadas e responsivas com React, Next.js e TypeScript, dando atenção especial a formulários, tipagem e performance de tela.",
          tools: [
            "React",
            "Next.js",
            "TypeScript",
            "Vite",
            "Material UI",
            "Zod",
          ],
        },
        {
          id: "ai",
          icon: "ai",
          title: "IA aplicada e automação",
          description:
            "Criação de agentes em Python com Gemini, RAG e padrão ReAct, além de scripts em PowerShell e Bash para automatizar tarefas repetitivas.",
          tools: ["Python", "Gemini", "RAG", "ReAct", "PowerShell", "Bash"],
        },
        {
          id: "cloud",
          icon: "cloud",
          title: "Cloud e entrega contínua",
          description:
            "Empacotamento com Docker, uso de AWS e Supabase e pipelines automatizados para publicar mudanças com segurança.",
          tools: [
            "Docker",
            "AWS",
            "Supabase",
            "GitHub Actions",
            "Vercel",
            "Git",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "Contato",
      channels: {
        whatsapp: "WhatsApp",
        email: "E-mail",
      },
      title: "Bora conversar?",
      description:
        "Se você tiver uma oportunidade, um projeto em mente ou quiser trocar ideia sobre desenvolvimento, pode me chamar por aqui.",
      whatsappInfo: {
        directLabel: "WhatsApp direto",
        directValue: "+55 (32) 99961-5269",
        directHref: "https://wa.me/5532999615269",
        responseLabel: "Retorno",
        responseValue: "Costumo responder no mesmo dia",
      },
      emailInfo: {
        emailLabel: "E-mail",
        emailValue: "marcospvs96@gmail.com",
        emailHref: "mailto:marcospvs96@gmail.com",
        locationLabel: "Localização",
        locationValue: "Guiricema, MG, Brasil",
      },
      form: {
        nameLabel: "Seu nome",
        namePlaceholder: "Ex: Ana Paula",
        contactLabel: "Seu e-mail ou WhatsApp",
        contactPlaceholder: "ana@empresa.com ou (32) 99999-9999",
        messageLabel: "Mensagem",
        messagePlaceholder: "Me conte um pouco sobre a vaga ou o projeto.",
        submit: "Enviar mensagem",
        submitted: "Tudo certo, abri seu aplicativo para finalizar o envio.",
        errors: {
          name: "Informe seu nome para eu saber quem está escrevendo.",
          contact: "Deixe um e-mail ou WhatsApp para eu conseguir responder.",
          message: "Escreva uma breve mensagem antes de enviar.",
        },
      },
    },
    footer: {
      headline: "Sempre aberto a boas conversas sobre produto e engenharia.",
      navigationTitle: "Navegação",
      projectsTitle: "Projetos",
      contactTitle: "Contato direto",
      linksTitle: "Links",
      copyright: "© 2026 Marcos Paulo Vimieiro",
      resumeLabel: "Currículo",
    },
  },
  en: {
    nav: {
      projects: "Projects",
      experience: "Experience",
      about: "About",
      stack: "Stack",
      contact: "Contact",
      downloadResume: "Resume",
      resumeHref:
        "https://drive.google.com/file/d/15p12pUQnC8RRMpiqZqmaiKY612wmKg6J/view?usp=sharing",
      openMenu: "Open navigation menu",
      menuTitle: "Navigation",
      menuDescription: "Jump directly to any section of the portfolio.",
      toggleTheme: "Toggle theme",
      switchToDark: "Switch to dark theme",
      switchToLight: "Switch to light theme",
    },
    brand: {
      name: "Marcos Paulo",
      role: "Full Stack Developer",
    },
    hero: {
      headline: "Marcos Paulo Vimieiro",
      description:
        "Full Stack Developer based in Minas Gerais, Brazil. Since 2023 I have been building web software with Node.js, Java, and React.",
      primaryCta: "See my work",
      portraitAlt: "Studio portrait of Marcos Paulo Vimieiro",
      locationNote: "Guiricema, MG, Brazil",
      focusNote: "Node.js · Java · React · AI",
    },
    projects: {
      eyebrow: "Projects",
      title: "Latest projects",
      description:
        "The two most recently updated public repositories from my GitHub profile, synced automatically via the API.",
      repoLabel: "View on GitHub",
      viewAllLabel: "View all projects",
      readReadmeLabel: "Read README",
      liveDemoLabel: "Live demo",
      emptyDescription: "No public description provided on GitHub.",
      updatedLabel: "Updated",
      fallbackCategory: "Repository",
      architectureShow: "View architecture",
      architectureHide: "Hide architecture",
      items: [
        {
          id: "fisiolink",
          visual: "fisiolink",
          imageSrc: "/projects/fisiolink-editorial.jpg",
          imageAlt:
            "Editorial studio still life representing FisioLink with sculpted stone arches, glowing orange glass arc, and dark anodized dial",
          category: "Full Stack SaaS",
          title: "FisioLink",
          description:
            "End-to-end SaaS application for scheduling and managing physiotherapy appointments. Built the NestJS backend integrated with Supabase, the Next.js web interface, and automated GitHub Actions CI/CD deploying to Vercel.",
          stack: ["NestJS", "Next.js", "Supabase", "GitHub Actions", "Vercel"],
          href: "https://github.com/marcospaulov",
        },
        {
          id: "react-ai-doc-agent",
          visual: "react-ai-agent",
          imageSrc: "/projects/react-ai-agent-editorial.jpg",
          imageAlt:
            "Editorial studio still life representing React AI Documentation Agent with ivory folios, smoked glass planes, and a luminous reasoning loop",
          category: "AI Agent",
          title: "React AI Documentation Agent",
          description:
            "Intelligent agent written in Python with Gemini using the ReAct paradigm and tools to inspect codebases, files, and Git repositories, automating technical documentation generation.",
          stack: ["Python", "Gemini", "ReAct", "RAG", "Git"],
          href: "https://github.com/marcospaulov",
        },
      ],
    },
    projectsPage: {
      eyebrow: "GitHub",
      title: "Projects",
      backHome: "Back to home",
      profileLabel: "GitHub profile",
      searchPlaceholder: "Search by name, description, language, or topic...",
      searchAriaLabel: "Search repositories",
      allLanguages: "All",
      allTopics: "All topics",
      sortLabel: "Sort by",
      sortRecent: "Recent",
      sortStars: "Stars",
      sortName: "A-Z",
      includeForks: "Include forks",
      hideForks: "Hide forks",
      showingSingular: "repository",
      showingPlural: "repositories",
      ofTotal: "of",
      emptyTitle: "No matching repositories",
      emptyDescription:
        "Try adjusting your search query or clearing active filters to see all projects.",
      resetFilters: "Reset filters",
      apiErrorTitle: "Could not load repositories right now",
      apiErrorDescription:
        "The GitHub public API did not respond or hit a temporary rate limit. You can still browse all repositories directly on GitHub.",
      forkBadge: "Fork",
      archivedBadge: "Archived",
      openReadmeHint: "Read README",
      openGitHubAria: "Open repository on GitHub",
    },
    readmeModal: {
      eyebrow: "Repository README",
      loading: "Loading README directly from GitHub...",
      notFoundTitle: "README not found",
      notFoundDescription:
        "This public repository does not have a published README.md file yet.",
      errorTitle: "Could not load README",
      errorDescription:
        "There was a temporary issue querying the GitHub API. Try again or open the repository directly.",
      retry: "Try again",
      close: "Close dialog",
      openGitHub: "View on GitHub",
      openHomepage: "Live demo",
      starsLabel: "stars",
      forksLabel: "forks",
      updatedLabel: "Updated",
      defaultDescription: "No public description provided on GitHub.",
    },
    experience: {
      eyebrow: "Experience",
      title: "Experience and education",
      description:
        "Hands-on work across front-end systems, automation, and client operations alongside my software engineering studies.",
      roles: [
        {
          id: "certa-solucoes",
          company: "Certa Soluções",
          location: "Ubá, Brazil",
          role: "Full Stack Developer",
          period: "May 2024 to Feb 2025",
          current: true,
          summary:
            "Owned client backup reliability, operational scripting, and remote technical support across corporate environments.",
          highlights: [
            "Managed and optimized local and remote backup routines, keeping 100% data integrity and cutting recovery time by 30% during failures.",
            "Built PowerShell and Bash scripts to automate backup execution and validation, lifting efficiency by 40% and lowering data-loss incidents by 25%.",
            "Resolved over 90% of remote support requests across workstations, servers, and printers on first contact while coordinating technical visits with internal teams.",
          ],
        },
        {
          id: "addebitare-capital",
          company: "Addebitare Capital S.A.",
          location: "São Paulo, Brazil",
          role: "Front-end Developer",
          period: "Dec 2023 to Jan 2024",
          summary:
            "Built two web applications integrated with the corporate backend for daily client document registration, search, and review.",
          highlights: [
            "Implemented React, TypeScript, Vite, and Material UI interfaces connected to REST APIs for faster screen loads and dynamic data updates.",
            "Structured and validated forms with React Hook Form and Zod, enforcing ESLint rules to reduce validation bugs and rework.",
          ],
        },
      ],
      educationTitle: "Education and languages",
      education: [
        {
          id: "puc-minas",
          institution: "PUC Minas",
          program: "Postgraduate Specialization in Software Engineering",
          period: "Apr 2025 to Apr 2026",
        },
        {
          id: "unifagoc",
          institution: "UNIFAGOC",
          program: "B.S. in Computer Science",
          period: "Jan 2021 to Dec 2024",
        },
        {
          id: "english-live",
          institution: "English Live",
          program: "Ongoing English Proficiency Program",
          period: "Mar 2025 to Mar 2027",
        },
      ],
    },
    about: {
      eyebrow: "About",
      title: "A bit about me",
      noteLabel: "Based in",
      noteValue: "Guiricema, Minas Gerais · Remote",
      paragraphs: [
        "I'm Marcos Paulo, a full stack developer from Guiricema, Minas Gerais. I started focusing on Node.js, Java, and React in 2023 while finishing my Computer Science degree at UNIFAGOC.",
        "Working on daily operational interfaces at Addebitare Capital and backup automation and technical support at Certa Soluções shaped how I approach code. I care about building software that is clear, predictable, and easy to maintain once real people depend on it.",
        "Through my postgraduate studies in Software Engineering at PUC Minas, I focus on single-tenant and multi-tenant architectures while building practical projects combining web applications, cloud pipelines, and AI agents with Python and Gemini.",
      ],
    },
    stack: {
      eyebrow: "Stack",
      title: "Stack and technical focus",
      description:
        "The languages, frameworks, and tools I rely on to ship and maintain production systems.",
      items: [
        {
          id: "backend",
          icon: "backend",
          title: "Backend and architecture",
          description:
            "Building APIs and services with Node.js, NestJS, and the JVM stack using Java, Kotlin, and Spring across single-tenant and multi-tenant setups.",
          tools: ["Node.js", "NestJS", "Java", "Kotlin", "Spring", "REST"],
        },
        {
          id: "frontend",
          icon: "frontend",
          title: "Frontend and interfaces",
          description:
            "Responsive, well-structured interfaces built with React, Next.js, and TypeScript, paying close attention to form validation and everyday speed.",
          tools: [
            "React",
            "Next.js",
            "TypeScript",
            "Vite",
            "Material UI",
            "Zod",
          ],
        },
        {
          id: "ai",
          icon: "ai",
          title: "Applied AI and automation",
          description:
            "Developing Python agents using Gemini, RAG, and the ReAct pattern alongside PowerShell and Bash scripts for operational automation.",
          tools: ["Python", "Gemini", "RAG", "ReAct", "PowerShell", "Bash"],
        },
        {
          id: "cloud",
          icon: "cloud",
          title: "Cloud and delivery",
          description:
            "Containerizing applications with Docker, working with AWS and Supabase, and automating releases with predictable CI/CD pipelines.",
          tools: [
            "Docker",
            "AWS",
            "Supabase",
            "GitHub Actions",
            "Vercel",
            "Git",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      channels: {
        whatsapp: "WhatsApp",
        email: "Email",
      },
      title: "Want to talk?",
      description:
        "If you have a role in mind, a project to build, or just want to talk software engineering, reach out here.",
      whatsappInfo: {
        directLabel: "Direct WhatsApp",
        directValue: "+55 (32) 99961-5269",
        directHref: "https://wa.me/5532999615269",
        responseLabel: "Reply time",
        responseValue: "Usually the same day",
      },
      emailInfo: {
        emailLabel: "Email",
        emailValue: "marcospvs96@gmail.com",
        emailHref: "mailto:marcospvs96@gmail.com",
        locationLabel: "Location",
        locationValue: "Guiricema, MG, Brazil",
      },
      form: {
        nameLabel: "Your name",
        namePlaceholder: "e.g. Alex Rivera",
        contactLabel: "Your email or WhatsApp",
        contactPlaceholder: "alex@company.com or +55 (32) 99999-9999",
        messageLabel: "Message",
        messagePlaceholder: "Tell me a bit about the role or project.",
        submit: "Send message",
        submitted: "Message ready, your app should open to finish sending.",
        errors: {
          name: "Please share your name so I know who is reaching out.",
          contact: "Please include an email or WhatsApp so I can reply.",
          message: "Please write a short message before sending.",
        },
      },
    },
    footer: {
      headline: "Always open to good conversations on product and engineering.",
      navigationTitle: "Navigation",
      projectsTitle: "Projects",
      contactTitle: "Direct contact",
      linksTitle: "Links",
      copyright: "© 2026 Marcos Paulo Vimieiro",
      resumeLabel: "Resume",
    },
  },
};
