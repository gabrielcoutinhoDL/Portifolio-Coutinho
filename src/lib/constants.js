export const PERSONAL = {
  name: 'Gabriel Coutinho',
  role: 'Desenvolvedor Frontend',
  tagline: 'Transformando ideias em experiências digitais de alto impacto',
  subtitle: 'Especialista React | JavaScript | TypeScript | interfaces que convertem',
  about: `Desenvolvedor Frontend com paixão por criar interfaces que não
  apenas funcionam, mas encantam. Especializado em React, transformo
  requisitos complexos em soluções elegantes e performáticas. Meu foco?
  Entregar experiências que usuários amam e que geram resultados reais.`,

  stats: [
    { number: '1+', label: 'Anos de Experiência' },
    { number: '3+', label: 'Projetos Entregues' },
    { number: '3+', label: 'Clientes Satisfeitos' },
  ],

  whatsapp: {
    number: '5583986543145',
    defaultMessage: 'Olá Gabriel! Vi seu portfólio e gostaria de conversar sobre um projeto.',
    ctaMessages: {
      hero: 'Olá Gabriel! Vi seu portfólio e gostaria de conversar sobre um projeto.',
      services: 'Olá! Quero saber mais sobre seus serviços de desenvolvimento frontend.',
      final: 'Olá Gabriel! Estou pronto para transformar minha ideia em realidade. Vamos conversar?',
    }
  },

  social: {
    github: 'gabrielcoutinhoDL',
    linkedin: 'https://www.linkedin.com/in/gabriel-coutinho-974864311',
  }
}

export const SERVICES = [
  {
    id: 1,
    title: 'Desenvolvimento Web',
    description: 'Construção de aplicações web modernas e escaláveis com React, Next.js e TypeScript.',
    icon: 'Code2',
    ctaMessage: 'Olá! Quero desenvolver um projeto web do zero. Pode me contar mais sobre como funciona?'
  },
  {
    id: 2,
    title: 'Interfaces Responsivas',
    description: 'Design adaptativo que funciona perfeitamente em qualquer dispositivo, do mobile ao desktop.',
    icon: 'Smartphone',
    ctaMessage: 'Olá! Preciso de uma interface responsiva para meu projeto. Vamos conversar sobre o escopo?'
  },
  {
    id: 3,
    title: 'Otimização de Performance',
    description: 'Acelere sua aplicação com técnicas avançadas de renderização e carregamento.',
    icon: 'Zap',
    ctaMessage: 'Olá! Tenho uma aplicação lenta e preciso otimizar. Você pode ajudar?'
  }
]

export const PROJECTS = [
  {
    id: 1,
    name: 'Dashboard E-commerce',
    description: 'Painel administrativo completo com gráficos, gestão de pedidos e inventário.',
    tech: ['React', 'TypeScript', 'Tailwind', 'Node.js'],
    github: 'https://github.com/gabrielcoutinhoDL',
    demo: null
  },
  {
    id: 2,
    name: 'Task Management App',
    description: 'Aplicação de gerenciamento de tarefas com drag-and-drop e colaboração em tempo real.',
    tech: ['React', 'TypeScript', 'Firebase'],
    github: 'https://github.com/gabrielcoutinhoDL',
    demo: null
  },
  {
    id: 3,
    name: 'Landing Page High-Convert',
    description: 'Página de captura otimizada para conversão com animações e micro-interações.',
    tech: ['React', 'Tailwind', 'Framer Motion'],
    github: 'https://github.com/gabrielcoutinhoDL',
    demo: null
  },
  {
    id: 4,
    name: 'Component Library',
    description: 'Sistema de design componentizado com documentação interativa e testes automatizados.',
    tech: ['React', 'Storybook', 'Tailwind', 'Vitest'],
    github: 'https://github.com/gabrielcoutinhoDL',
    demo: null
  }
]

export const STACK = [
  { name: 'React', icon: 'Atom' },
  { name: 'JavaScript', icon: 'FileCode' },
  { name: 'TypeScript', icon: 'FileCode2' },
  { name: 'Tailwind CSS', icon: 'Paintbrush' },
  { name: 'Vite', icon: 'Zap' },
  { name: 'Git', icon: 'GitBranch' },
  { name: 'Node.js', icon: 'Server' },
  { name: 'Next.js', icon: 'Hexagon' },
  { name: 'Figma', icon: 'PenTool' },
  { name: 'CSS3', icon: 'Palette' },
  { name: 'HTML5', icon: 'Code' },
  { name: 'API REST', icon: 'Network' },
]

export const WHATSAPP_LINK = (message) =>
  `https://wa.me/${PERSONAL.whatsapp.number}?text=${encodeURIComponent(message)}`
