/*
 * Dados dos projetos reais do Leandro.
 * Cada projeto vira uma rota própria (/:slug), como na referência
 * (drukarov.com → ./rsbank, ./crave).
 * Imagens de apoio dos estudos de caso: Unsplash (banco gratuito).
 */
export const projects = [
  {
    slug: 'kinetic-stride',
    title: 'KINETIC STRIDE',
    tagline: 'E-commerce de performance esportiva',
    category: 'E-commerce',
    year: '2025',
    stack: ['React', 'Tailwind', 'Framer Motion', 'Stripe'],
    image: '/projects/kinetic-stride.png',
    intro:
      'Loja de alta performance para artigos esportivos, com foco em velocidade de navegação e um checkout sem fricção via Stripe.',
    challenge:
      'O desafio era traduzir a sensação de movimento e energia do esporte para uma interface web sem sacrificar a performance. Cada milissegundo de carregamento importava para a conversão.',
    solution:
      'Construí uma vitrine com micro-interações em Framer Motion, imagens otimizadas e um fluxo de compra em etapa única. O resultado é uma experiência que parece tão rápida quanto os produtos que vende.',
    gallery: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1600&auto=format&fit=crop',
    ],
  },
  {
    slug: 'coringa-tailored-chaos',
    title: 'CORINGA',
    tagline: 'E-commerce editorial — Tailored Chaos',
    category: 'E-commerce Editorial',
    year: '2025',
    stack: ['Next.js', 'Tailwind', 'GSAP', 'Sanity'],
    image: '/projects/coringa-tailored-chaos.png',
    intro:
      'Uma loja com alma de revista: moda autoral apresentada com direção de arte forte, animações GSAP e conteúdo gerenciado no Sanity.',
    challenge:
      'A marca pedia caos controlado — um layout editorial que quebrasse a grade tradicional de e-commerce sem quebrar a usabilidade nem o SEO.',
    solution:
      'Criei um sistema de blocos editoriais no Sanity que a equipe remonta a cada coleção, com transições GSAP orquestradas por scroll. O e-commerce vira campanha, e a campanha vira conversão.',
    gallery: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1600&auto=format&fit=crop',
    ],
  },
  {
    slug: 'tito-burger-brutal',
    title: 'TITO BURGER',
    tagline: 'Food delivery com atitude brutalista',
    category: 'Food Delivery',
    year: '2024',
    stack: ['React', 'Tailwind', 'Node.js', 'PIX API'],
    image: '/projects/tito-burger-brutal.png',
    intro:
      'Plataforma própria de delivery para uma hamburgueria de bairro, com identidade brutalista e pagamento instantâneo via PIX.',
    challenge:
      'Fugir dos marketplaces e das taxas abusivas: a hamburgueria precisava de um canal direto de pedidos que fosse tão memorável quanto o cardápio.',
    solution:
      'Desenvolvi o fluxo completo — cardápio, carrinho, pedido e cobrança PIX em tempo real com Node.js. A estética brutal virou marca registrada e o pedido direto virou o canal principal.',
    gallery: [
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1600&auto=format&fit=crop',
    ],
  },
  {
    slug: 'chronos-luxury-edit',
    title: 'CHRONOS',
    tagline: 'E-commerce premium de relojoaria',
    category: 'E-commerce Premium',
    year: '2024',
    stack: ['Next.js', 'Tailwind', 'Supabase'],
    image: '/projects/chronos-luxury-edit.png',
    intro:
      'The Luxury Edit: uma vitrine digital para relógios de alto padrão, onde cada detalhe da interface respeita o valor do produto.',
    challenge:
      'Vender relógios de luxo online exige confiança absoluta. A interface precisava transmitir precisão, herança e exclusividade — sem parecer um catálogo genérico.',
    solution:
      'Next.js com renderização híbrida para páginas de produto impecáveis, autenticação e estoque no Supabase, e uma fotografia de produto tratada como protagonista em cada tela.',
    gallery: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=1600&auto=format&fit=crop',
    ],
  },
  {
    slug: 'gluxxa-essence-aura',
    title: 'GLUXXA',
    tagline: 'E-commerce de luxo — perfumaria',
    category: 'E-commerce de Luxo',
    year: '2024',
    stack: ['React', 'Tailwind', 'Mercado Pago'],
    image: '/projects/gluxxa-essence-aura.png',
    intro:
      'Essence Aura: perfumaria artesanal de luxo com uma experiência sensorial de compra e checkout nativo via Mercado Pago.',
    challenge:
      'Perfume não se cheira pela tela. O desafio era construir desejo apenas com tipografia, cor, ritmo e storytelling — e converter esse desejo sem atrito no pagamento.',
    solution:
      'Cada fragrância ganhou uma página-capítulo com paleta e movimento próprios. A integração com Mercado Pago aceita PIX, cartão e boleto sem tirar o cliente da atmosfera da marca.',
    gallery: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1600&auto=format&fit=crop',
    ],
  },
  {
    slug: 'stretkat-urban-gear',
    title: 'STRETKAT',
    tagline: 'E-commerce streetwear — Urban Gear',
    category: 'E-commerce Streetwear',
    year: '2023',
    stack: ['Next.js', 'Tailwind', 'Shopify API'],
    image: '/projects/stretkat-urban-gear.png',
    intro:
      'Streetwear com estética de rua e infraestrutura de gente grande: storefront headless em Next.js sobre a Shopify Storefront API.',
    challenge:
      'A marca queria drops relâmpago com tráfego intenso e visual que o tema padrão da Shopify jamais entregaria — sem abrir mão do back-office da plataforma.',
    solution:
      'Separei a vitrine do motor: front headless em Next.js com cache agressivo para aguentar os drops, e a Shopify cuidando de estoque, pedidos e pagamentos por trás.',
    gallery: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1600&auto=format&fit=crop',
    ],
  },
]

export function getProject(slug) {
  return projects.find((p) => p.slug === slug)
}

export function getNextProject(slug) {
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}
