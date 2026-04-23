# Portfolio Gabriel Coutinho - Especificação Técnica

## 1. Conceito & Visão

Portfolio pessoal minimalista e sofisticado com tema "**Dark Brutalist**" — combina a ousadia visual do brutalismo digital com a elegância do minimalismo escuro. A experiência transmite confiança e competência técnica, com CTAs estratégicos para WhatsApp que maximizam conversão. O portfólio funciona como uma máquina de captura de clientes, não um currículo digital genérico.

## 2. Design Language

### Aesthetic Direction
**Dark Brutalist Minimal** — Fundos profundos em negro (#0a0a0a), tipografia bold com контраст tinggi, elementos geométricos cortantes, e акцентный verde neon (#00ff88) para CTAs e micro-interações. Inspirado em sites de desenvolvedores como Rect（0x）e referências de design brutalista.

### Color Palette
```
--bg-primary: #0a0a0a       // Fundo principal
--bg-secondary: #111111     // Seções alternadas
--bg-card: #1a1a1a          // Cards e elementos elevados
--text-primary: #ffffff      // Texto principal
--text-secondary: #888888    // Texto secundário
--accent: #00ff88           // Verde neon - CTAs e destaques
--accent-hover: #00cc6a     // Hover state do accent
--border: #2a2a2a           // Bordas sutis
```

### Typography
- **Headings**: `Space Grotesk` (700) — geométrica e moderna
- **Body**: `Inter` (400, 500) — legibilidade perfeita
- **Mono/Code**: `JetBrains Mono` — para snippets e labels técnicos

### Spatial System
- Base unit: 4px
- Section padding: 120px vertical (desktop), 80px (mobile)
- Container max-width: 1200px
- Card border-radius: 0px (brutalist edge) ou 2px máximo
- Gap rhythm: 16px, 24px, 32px, 48px

### Motion Philosophy
- **Entrada de seções**: Fade-in + translate-y de 30px, 600ms ease-out, staggered 100ms
- **Hover em cards**: Scale 1.02, border-color accent, 200ms
- **CTAs**: Pulse sutil no ícone, scale 1.05 on hover
- **Scroll**: Parallax sutil no hero (0.5x speed)
- **Page load**: Hero text revela letra por letra com stagger

### Visual Assets
- **Icons**: Lucide React (consistente, profissional)
- **Avatar**: Placeholder geométrico abstrato (gerado via CSS)
- **Decorative**: Grid pattern sutil no background, linhas diagonais nos borders
- **No imagens stock** — foco total no conteúdo

## 3. Layout & Structure

### Page Flow (Single Page, Section-based)

```
┌─────────────────────────────────────────┐
│  HEADER (fixed, blur backdrop)          │
│  Logo + Nav Links + CTA Principal       │
├─────────────────────────────────────────┤
│  HERO SECTION                           │
│  - Headline impactante                  │
│  - Subtítulo com especialidade          │
│  - CTA Primário WhatsApp                │
│  - Badge com stack técnica              │
├─────────────────────────────────────────┤
│  ABOUT SECTION                          │
│  - Texto de apresentação                │
│  - Estatísticas (anos exp, projetos)   │
├─────────────────────────────────────────┤
│  SERVICES SECTION                       │
│  - Cards com serviços oferecidos        │
│  - CTAs em cada card                    │
├─────────────────────────────────────────┤
│  PROJECTS SECTION                       │
│  - Grid de projetos destaque            │
│  - Hover com tech stack                 │
│  - Links para demo/repo                 │
├─────────────────────────────────────────┤
│  STACK SECTION                          │
│  - Logos das tecnologias                │
│  - Níveis visuais de proficiência       │
├─────────────────────────────────────────┤
│  TESTIMONIALS/REPUTATION                │
│  - LinkedIn rating,GitHub stats         │
├─────────────────────────────────────────┤
│  CTA FINAL (full-width)                │
│  - Proposta de valor + WhatsApp         │
├─────────────────────────────────────────┤
│  FOOTER                                 │
│  - Links sociais + copyright            │
└─────────────────────────────────────────┘
```

### Responsive Strategy
- **Desktop (1200px+)**: Layout completo, animações full
- **Tablet (768px-1199px)**: Grid adaptado 2 cols, nav collapse
- **Mobile (< 768px)**: Single column, menu hamburger, CTAs sticky bottom

## 4. Features & Interactions

### Header
- Fixed com blur backdrop (backdrop-filter: blur(12px))
- Scroll: Background solidifica após 100px scroll
- Links: Smooth scroll para seções
- CTA: Botão "Fale Comigo" com ícone WhatsApp

### Hero Section
- **Headline**: "Desenvolvedor Frontend que transforma ideias em experiências"
- **Subtitle**: "Especialista React | JavaScript | TypeScript | interfaces que convertem"
- **Primary CTA**: "Vamos Conversar no WhatsApp" → link wa.me
- **Badge stack**: Pills com tecnologias principais
- **Animation**: Text reveal staggered, entrada do card com delay

### About Section
- Parágrafo de apresentação (2-3 linhas, tom conversational mas profissional)
- 3 stat cards: "X+ Anos de Experiência", "X+ Projetos Entregues", "X+ Clientes Satisfeitos"
- Stat cards têm número em accent color, label em text-secondary

### Services Section
- 3 cards: "Desenvolvimento Web", "Interfaces Responsivas", "Otimização de Performance"
- Cada card:
  - Ícone Lucide
  - Título do serviço
  - Descrição curta (2 linhas)
  - CTA secundário "Saiba Mais" → WhatsApp com msg específica
- Hover: border-left accent, subtle glow

### Projects Section
- Grid 2x2 ou 3 colunas (responsivo)
- Cards de projeto com:
  - Nome do projeto
  - Descrição curta
  - Tech stack pills
  - Links: Demo (se houver) + GitHub repo
- Placeholder projects (pode editar depois):
  1. E-commerce Dashboard
  2. Task Management App
  3. Landing Page High-convert
  4. Component Library

### Stack Section
- Grid de logos/icons das tecnologias
- Tecnologias: React, JavaScript, TypeScript, Tailwind CSS, Vite, Git, Node.js, Next.js, Figma, CSS3, HTML5
- Cada tech: ícone + nome, hover com tooltip "X anos"
- Animação de entrada staggered

### Reputation Section
- LinkedIn badge/embed
- GitHub stats card (simple)
- "Disponível para projetos" badge com pulse animation

### Final CTA Section
- Background: accent color (gradiente sutil)
- "Pronto para transformar sua ideia em realidade?"
- Botão grande: "Iniciar Conversa no WhatsApp"
- Texto: "Resposta em até 2 horas"

### Footer
- Links: GitHub, LinkedIn, WhatsApp
- Copyright com ano atual
- "Construído com React + Vite + Tailwind"

## 5. Component Inventory

### Button
- **Variants**: primary (accent bg), secondary (outline), ghost
- **Sizes**: sm, md, lg
- **States**: default, hover (scale 1.05, brightness), active (scale 0.98), disabled (opacity 0.5)
- **Props**: children, variant, size, onClick, href (for links), icon (optional)

### Card
- Background: bg-card
- Border: 1px solid border
- Padding: 24px ou 32px
- **Hover state**: border-accent, translateY(-4px), shadow

### Section
- Wrapper com padding vertical
- Container centralizado
- Optional: background variant (primary/secondary)

### Badge/Pill
- Background: bg-card
- Border: border
- Padding: 4px 12px
- Font: text-sm mono
- **Tech Badge**: inclui ícone (lucide) + texto

### StatCard
- Number grande em accent
- Label pequeno em text-secondary
- Animação de count-up on scroll into view

### NavLink
- Text with hover underline animation
- Active state com accent underline

### SocialButton
- Circle ou pill com ícone
- Hover: accent color, scale 1.1

## 6. Technical Approach

### Stack
- **Runtime**: React 19
- **Bundler**: Vite 8
- **Styling**: Tailwind CSS v4
- **Compiler**: React Compiler (babel-plugin-react-compiler)
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Space Grotesk, Inter, JetBrains Mono)

### Architecture (React Compiler Compliant)
```
src/
├── main.jsx              # Entry point
├── App.jsx               # Main app with sections
├── index.css             # Tailwind imports + custom CSS
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Projects.jsx
│   ├── Stack.jsx
│   ├── Reputation.jsx
│   ├── FinalCTA.jsx
│   └── Footer.jsx
├── ui/
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Badge.jsx
│   ├── Section.jsx
│   └── SocialButton.jsx
└── lib/
    └── constants.js      # Data: projects, services, tech stack, WhatsApp config
```

### Key Implementation Notes
- **NO useMemo, useCallback, React.memo** — compilador gerencia reatividade
- Composição de componentes > abstrações prematuras
- Dados centralizados em constants.js para fácil atualização
- WhatsApp links: `https://wa.me/5583986543145?text=${encodeURIComponent(message)}`
- Mensagens pré-configuradas para cada CTA (diferentes contextos)
- Lazy loading de seções com Intersection Observer (CSS-only se possível, ou mínimo JS)

### WhatsApp CTA Messages
1. **CTA Principal (Hero)**: "Olá Gabriel! Vi seu portfólio e gostaria de conversar sobre um projeto."
2. **CTA Serviços**: "Olá! Quero saber mais sobre seus serviços de desenvolvimento frontend."
3. **CTA Final**: "Olá Gabriel! Estou pronto para transformar minha ideia em realidade. Vamos conversar?"

### Performance Targets
- Lighthouse: 95+ em todas métricas
- First Contentful Paint: < 1.5s
- No layout shift
- Animações em GPU (transform, opacity)
