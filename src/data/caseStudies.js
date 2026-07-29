/*
 * Conteúdo dos estudos de caso — um objeto por projeto (chave = slug).
 *
 * ▸ COMO EDITAR: todos os textos abaixo são placeholders em pt-BR.
 *   Troque livremente os textos, hex das cores, fontes e URLs de imagem.
 *   As imagens genéricas vêm do Unsplash/Picsum (banco gratuito) — substitua
 *   pelas suas capturas reais quando tiver.
 *
 * ▸ ESTRUTURA DE CADA ESTUDO DE CASO (todas as seções são opcionais —
 *   se remover uma chave, a seção simplesmente não renderiza):
 *   overview   → texto de abertura + meta (papel, timeline, plataforma)
 *   structure  → seção texto + imagem ("estrutura do projeto")
 *   design     → design system: tipografia e paleta de cores (swatches)
 *   visual     → texto + grid de telas desktop
 *   features   → blocos alternados de texto + imagem ("o que foi feito")
 *   ticker     → itens do letreiro infinito (marquee)
 *   carousel   → título + imagens do carrossel (drag + autoplay)
 *   mobile     → texto + grid de telas mobile
 *   fullBleed  → imagem de largura total com parallax
 *   results    → texto de resultados + estatísticas
 */

const unsplash = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`

const picsum = (seed, w = 640, h = 1280) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`

export const caseStudies = {
  /* ──────────────────────────── KINETIC STRIDE ─────────────────────────── */
  'kinetic-stride': {
    overview: {
      text: 'A Kinetic Stride nasceu para vender performance. O projeto cobriu tudo: da arquitetura da loja ao checkout via Stripe, passando por um sistema visual que traduz velocidade em interface. Fui responsável pelo design, pelo front-end e pelas integrações de pagamento.',
      role: 'Design & Desenvolvimento',
      timeline: '3 meses · 2025',
      platform: 'Web · E-commerce',
    },
    structure: {
      title: 'Estrutura da loja',
      text: 'A navegação foi desenhada em torno de três fluxos: descobrir, comparar e comprar. Home, vitrine por categoria, página de produto com prova social e um checkout de etapa única — nada entre o desejo e a conversão.',
      image: unsplash('photo-1461896836934-ffe607ba8211', 2000),
    },
    design: {
      typography: [
        { name: 'Poppins Bold', role: 'Títulos e números de destaque' },
        { name: 'Inter Regular', role: 'Corpo de texto e microcopy' },
      ],
      palette: {
        label: 'Cores principais',
        main: [
          { name: 'Asphalt', hex: '#0d0d0d' },
          { name: 'Volt', hex: '#c8f542' },
          { name: 'Snow', hex: '#f4f4f2' },
          { name: 'Steel', hex: '#35383b' },
        ],
        supportLabel: 'Cores de apoio — uma por categoria de produto',
        support: [
          { name: 'Sprint', hex: '#ff5c39' },
          { name: 'Trail', hex: '#3a7d5c' },
          { name: 'Court', hex: '#4d6bd8' },
          { name: 'Gym', hex: '#b8893a' },
        ],
      },
    },
    visual: {
      title: 'Design visual',
      text: 'Cada tela usa diagonais, recortes e números grandes para transmitir movimento — mas a hierarquia continua rígida: produto primeiro, interface depois. As animações reforçam a sensação de resposta imediata.',
      images: [
        unsplash('photo-1542291026-7eec264c27ff'),
        unsplash('photo-1552674605-db6ffd4facb5'),
      ],
    },
    features: [
      {
        title: 'Vitrine com micro-interações',
        text: 'Cards de produto reagem ao cursor com profundidade sutil. As imagens trocam para a foto em uso no hover, encurtando a decisão de compra.',
        image: unsplash('photo-1517836357463-d25dfeac3438'),
      },
      {
        title: 'Checkout em etapa única',
        text: 'Endereço, frete e pagamento na mesma tela, com Stripe Elements. A cada campo válido a interface confirma visualmente o progresso.',
        image: unsplash('photo-1556742049-0cfed4f6a45d'),
      },
    ],
    ticker: [
      'Checkout em uma etapa',
      'Micro-interações',
      'Stripe Elements',
      'Vitrine dinâmica',
      'Prova social',
      'Imagens otimizadas',
      'Filtros instantâneos',
      'Carrinho persistente',
    ],
    carousel: {
      title: 'Telas do projeto',
      text: 'Arraste para navegar pelas principais telas da loja.',
      images: [
        unsplash('photo-1542291026-7eec264c27ff'),
        unsplash('photo-1461896836934-ffe607ba8211'),
        unsplash('photo-1517836357463-d25dfeac3438'),
        unsplash('photo-1552674605-db6ffd4facb5'),
      ],
    },
    mobile: {
      title: 'Mobile first',
      text: 'Mais de 70% do tráfego esperado era mobile. Toda a jornada foi desenhada primeiro na menor tela: navegação por gestos, filtros em bottom-sheet e checkout com teclado numérico nativo.',
      images: [
        picsum('kinetic-m1'),
        picsum('kinetic-m2'),
        picsum('kinetic-m3'),
      ],
    },
    fullBleed: {
      image: unsplash('photo-1552674605-db6ffd4facb5', 2400),
    },
    results: {
      text: 'A loja carrega em menos de um segundo em 4G e o funil de compra tem metade das etapas de um e-commerce tradicional. O resultado é uma experiência que parece tão rápida quanto os produtos que vende.',
      stats: [
        { value: '0.9s', label: 'Tempo de carregamento (LCP)' },
        { value: '1 etapa', label: 'Do carrinho ao pagamento' },
        { value: '100', label: 'Performance no Lighthouse' },
      ],
    },
  },

  /* ─────────────────────────────── CORINGA ─────────────────────────────── */
  'coringa-tailored-chaos': {
    overview: {
      text: 'Coringa — Tailored Chaos é uma loja com alma de revista. O desafio foi criar um sistema editorial que a equipe remonta a cada coleção, com transições GSAP orquestradas por scroll e conteúdo gerenciado no Sanity. Assinei direção de arte digital e desenvolvimento.',
      role: 'Direção de arte & Desenvolvimento',
      timeline: '4 meses · 2025',
      platform: 'Web · E-commerce editorial',
    },
    structure: {
      title: 'Sistema de blocos editoriais',
      text: 'Em vez de templates fixos, a loja é montada com blocos: manchete, lookbook, produto em destaque, citação, vídeo. A cada coleção o time reorganiza os blocos no Sanity e a campanha inteira muda de cara sem uma linha de código.',
      image: unsplash('photo-1490481651871-ab68de25d43d', 2000),
    },
    design: {
      typography: [
        { name: 'Migra Extrabold', role: 'Manchetes editoriais' },
        { name: 'Neue Montreal', role: 'Corpo de texto e navegação' },
      ],
      palette: {
        label: 'Cores principais',
        main: [
          { name: 'Tinta', hex: '#111111' },
          { name: 'Papel', hex: '#efeae3' },
          { name: 'Sangue', hex: '#c22f2f' },
        ],
        supportLabel: 'Cores de campanha — trocam a cada coleção',
        support: [
          { name: 'Caos', hex: '#7863ff' },
          { name: 'Neon', hex: '#d9ff3d' },
          { name: 'Cobre', hex: '#b46a3c' },
        ],
      },
    },
    visual: {
      title: 'Design visual',
      text: 'O layout quebra a grade de e-commerce de propósito: imagens sangram, títulos se sobrepõem, o scroll dita o ritmo. O caos é coreografado — a usabilidade e o SEO continuam intactos por baixo da direção de arte.',
      images: [
        unsplash('photo-1509631179647-0177331693ae'),
        unsplash('photo-1445205170230-053b83016050'),
      ],
    },
    features: [
      {
        title: 'Transições por scroll',
        text: 'Timelines GSAP amarradas ao scroll criam a sensação de folhear uma revista: cada dobra revela a próxima peça da coleção.',
        image: unsplash('photo-1529139574466-a303027c1d8b'),
      },
      {
        title: 'Lookbook comprável',
        text: 'As fotos de campanha são navegáveis: cada peça no look é um hotspot que abre o produto sem sair da narrativa.',
        image: unsplash('photo-1483985988355-763728e1935b'),
      },
    ],
    ticker: [
      'Blocos editoriais',
      'Transições GSAP',
      'Lookbook comprável',
      'CMS Sanity',
      'Direção de arte',
      'Campanhas sazonais',
      'Grade quebrada',
      'Scroll storytelling',
    ],
    carousel: {
      title: 'A coleção em telas',
      text: 'Arraste para percorrer os destaques da campanha.',
      images: [
        unsplash('photo-1509631179647-0177331693ae'),
        unsplash('photo-1483985988355-763728e1935b'),
        unsplash('photo-1490481651871-ab68de25d43d'),
        unsplash('photo-1445205170230-053b83016050'),
      ],
    },
    mobile: {
      title: 'Editorial de bolso',
      text: 'No mobile a revista vira um feed vertical: blocos empilhados, tipografia recalibrada e os mesmos hotspots compráveis adaptados ao toque.',
      images: [
        picsum('coringa-m1'),
        picsum('coringa-m2'),
        picsum('coringa-m3'),
      ],
    },
    fullBleed: {
      image: unsplash('photo-1529139574466-a303027c1d8b', 2400),
    },
    results: {
      text: 'O e-commerce virou campanha e a campanha virou conversão. A equipe lança uma coleção nova por trimestre sem depender de desenvolvimento, e o tempo de permanência na loja triplicou.',
      stats: [
        { value: '3×', label: 'Tempo de permanência' },
        { value: '0 código', label: 'Para lançar uma coleção' },
        { value: '4/ano', label: 'Campanhas completas' },
      ],
    },
  },

  /* ────────────────────────────── TITO BURGER ──────────────────────────── */
  'tito-burger-brutal': {
    overview: {
      text: 'O Tito Burger precisava fugir dos marketplaces e das taxas abusivas. Construí a plataforma própria de delivery — cardápio, carrinho, pedido e cobrança PIX em tempo real — com uma identidade brutalista impossível de confundir com app de franquia.',
      role: 'Design & Desenvolvimento full-stack',
      timeline: '2 meses · 2024',
      platform: 'Web app · Food delivery',
    },
    structure: {
      title: 'Fluxo do pedido',
      text: 'Quatro telas, zero fricção: cardápio, montagem do lanche, carrinho e pagamento. O status do pedido atualiza em tempo real via WebSocket — do "recebido" ao "saiu para entrega".',
      image: unsplash('photo-1466978913421-dad2ebd01d17', 2000),
    },
    design: {
      typography: [
        { name: 'Archivo Black', role: 'Títulos gritados do cardápio' },
        { name: 'Space Grotesk', role: 'Preços, corpo e interface' },
      ],
      palette: {
        label: 'Cores principais',
        main: [
          { name: 'Chapa', hex: '#141414' },
          { name: 'Mostarda', hex: '#e8b019' },
          { name: 'Ketchup', hex: '#d92b2b' },
          { name: 'Pão', hex: '#f3e3c3' },
        ],
        supportLabel: 'Cores de status do pedido',
        support: [
          { name: 'Recebido', hex: '#4d6bd8' },
          { name: 'Na chapa', hex: '#e8720c' },
          { name: 'A caminho', hex: '#3a9d5c' },
        ],
      },
    },
    visual: {
      title: 'Design visual',
      text: 'Bordas duras, sombras chapadas, tipografia enorme: o brutalismo aqui não é enfeite, é posicionamento. O cardápio parece um lambe-lambe de rua — e converte como um funil de venda.',
      images: [
        unsplash('photo-1568901346375-23c9450c58cd'),
        unsplash('photo-1571091718767-18b5b1457add'),
      ],
    },
    features: [
      {
        title: 'Monte seu lanche',
        text: 'Construtor visual de hambúrguer: cada ingrediente empilha na tela em tempo real, com preço recalculado a cada toque.',
        image: unsplash('photo-1550547660-d9450f859349'),
      },
      {
        title: 'PIX em tempo real',
        text: 'QR Code gerado na hora com confirmação via webhook em segundos. O pedido só entra na chapa com o pagamento confirmado — sem calote, sem maquininha.',
        image: unsplash('photo-1556742049-0cfed4f6a45d'),
      },
    ],
    ticker: [
      'PIX instantâneo',
      'Monte seu lanche',
      'Status em tempo real',
      'Zero marketplace',
      'Identidade brutalista',
      'Cardápio vivo',
      'WebSocket',
      'Pedido direto',
    ],
    carousel: {
      title: 'Telas do app',
      text: 'Arraste para ver o fluxo completo do pedido.',
      images: [
        unsplash('photo-1568901346375-23c9450c58cd'),
        unsplash('photo-1550547660-d9450f859349'),
        unsplash('photo-1571091718767-18b5b1457add'),
        unsplash('photo-1586190848861-99aa4a171e90'),
      ],
    },
    mobile: {
      title: 'Feito para o balcão e para o sofá',
      text: 'O pedido acontece no celular, na fila ou no sofá. Botões gigantes, contraste alto e o carrinho sempre a um toque de distância.',
      images: [picsum('tito-m1'), picsum('tito-m2'), picsum('tito-m3')],
    },
    fullBleed: {
      image: unsplash('photo-1586190848861-99aa4a171e90', 2400),
    },
    results: {
      text: 'O canal direto virou o principal: a hamburgueria parou de dividir margem com marketplace e passou a ser dona dos próprios dados de cliente. A estética brutal virou marca registrada do bairro.',
      stats: [
        { value: '0%', label: 'Taxa de marketplace' },
        { value: '~5s', label: 'Confirmação do PIX' },
        { value: '#1', label: 'Canal de pedidos da casa' },
      ],
    },
  },

  /* ─────────────────────────────── CHRONOS ─────────────────────────────── */
  'chronos-luxury-edit': {
    overview: {
      text: 'Chronos — The Luxury Edit é uma vitrine digital para relógios de alto padrão. Vender luxo online exige confiança absoluta: cada decisão de interface precisou transmitir precisão, herança e exclusividade. Cuidei do design e do desenvolvimento em Next.js + Supabase.',
      role: 'Design & Desenvolvimento',
      timeline: '3 meses · 2024',
      platform: 'Web · E-commerce premium',
    },
    structure: {
      title: 'Arquitetura da vitrine',
      text: 'Coleções curadas em vez de catálogo infinito. Cada relógio tem uma página-dossiê: história da peça, especificações técnicas, fotografia macro e procedência documentada.',
      image: unsplash('photo-1508057198894-247b23fe5ade', 2000),
    },
    design: {
      typography: [
        { name: 'Canela Light', role: 'Nomes das peças e títulos' },
        { name: 'Söhne', role: 'Especificações e corpo' },
      ],
      palette: {
        label: 'Cores principais',
        main: [
          { name: 'Ébano', hex: '#0b0a08' },
          { name: 'Champagne', hex: '#d4c19a' },
          { name: 'Marfim', hex: '#f5f1e8' },
        ],
        supportLabel: 'Acabamentos — espelham os materiais das caixas',
        support: [
          { name: 'Ouro rosé', hex: '#b76e5d' },
          { name: 'Aço', hex: '#8b929c' },
          { name: 'Titânio', hex: '#5a5d63' },
        ],
      },
    },
    visual: {
      title: 'Design visual',
      text: 'A fotografia é a protagonista: fundo escuro, luz dura, macro nos mostradores. A interface se retira — margens generosas, tipografia serifada e nenhum elemento competindo com o produto.',
      images: [
        unsplash('photo-1524805444758-089113d48a6d'),
        unsplash('photo-1547996160-81dfa63595aa'),
      ],
    },
    features: [
      {
        title: 'Página-dossiê por peça',
        text: 'Cada relógio é apresentado como peça de leilão: proveniência, movimento, materiais e fotografia macro em zoom progressivo.',
        image: unsplash('photo-1522312346375-d1a52e2b99b3'),
      },
      {
        title: 'Reserva com concierge',
        text: 'Peças acima de um certo valor não têm botão de compra — têm agendamento com especialista. O Supabase gerencia estoque, reservas e autenticação.',
        image: unsplash('photo-1533139502658-0198f920d8e8'),
      },
    ],
    ticker: [
      'Fotografia macro',
      'Página-dossiê',
      'Concierge digital',
      'Procedência documentada',
      'Coleções curadas',
      'Renderização híbrida',
      'Estoque em tempo real',
      'Zoom progressivo',
    ],
    carousel: {
      title: 'A coleção',
      text: 'Arraste para percorrer as peças em destaque.',
      images: [
        unsplash('photo-1524805444758-089113d48a6d'),
        unsplash('photo-1522312346375-d1a52e2b99b3'),
        unsplash('photo-1547996160-81dfa63595aa'),
        unsplash('photo-1533139502658-0198f920d8e8'),
      ],
    },
    mobile: {
      title: 'Luxo na palma da mão',
      text: 'No mobile a experiência vira um folheio de catálogo impresso: uma peça por tela, gestos suaves e o concierge a um toque.',
      images: [picsum('chronos-m1'), picsum('chronos-m2'), picsum('chronos-m3')],
    },
    fullBleed: {
      image: unsplash('photo-1547996160-81dfa63595aa', 2400),
    },
    results: {
      text: 'A vitrine elevou o tíquete médio e virou argumento de venda nas conversas do concierge. Nenhum catálogo genérico: cada peça recebe o palco que o preço exige.',
      stats: [
        { value: '+40%', label: 'Tíquete médio (placeholder)' },
        { value: '100%', label: 'Peças com dossiê completo' },
        { value: '2×', label: 'Conversão via concierge' },
      ],
    },
  },

  /* ─────────────────────────────── GLUXXA ──────────────────────────────── */
  'gluxxa-essence-aura': {
    overview: {
      text: 'Gluxxa — Essence Aura é uma perfumaria artesanal de luxo. Perfume não se cheira pela tela: o desafio foi construir desejo apenas com tipografia, cor, ritmo e storytelling — e converter esse desejo sem atrito via Mercado Pago.',
      role: 'Design & Desenvolvimento',
      timeline: '3 meses · 2024',
      platform: 'Web · E-commerce de luxo',
    },
    structure: {
      title: 'Uma página-capítulo por fragrância',
      text: 'Cada fragrância é um capítulo com paleta, ritmo e movimento próprios: notas de saída, coração e fundo são reveladas em sequência conforme o scroll, como uma degustação guiada.',
      image: unsplash('photo-1588405748880-12d1d2a59f75', 2000),
    },
    design: {
      typography: [
        { name: 'Ogg Regular', role: 'Nomes das fragrâncias' },
        { name: 'Founders Grotesk', role: 'Notas, corpo e interface' },
      ],
      palette: {
        label: 'Cores principais',
        main: [
          { name: 'Noir', hex: '#121014' },
          { name: 'Âmbar', hex: '#c98e4a' },
          { name: 'Nácar', hex: '#f2ece4' },
        ],
        supportLabel: 'Uma cor por fragrância da casa',
        support: [
          { name: 'Oud', hex: '#6d4a3a' },
          { name: 'Vetiver', hex: '#5c7052' },
          { name: 'Íris', hex: '#8a7ba8' },
          { name: 'Cítrico', hex: '#d9a13d' },
        ],
      },
    },
    visual: {
      title: 'Design visual',
      text: 'A direção visual traduz olfato em imagem: texturas macro, luz quente e movimento lento. Cada capítulo muda a paleta da interface inteira — o site "veste" a fragrância que você está lendo.',
      images: [
        unsplash('photo-1541643600914-78b084683601'),
        unsplash('photo-1594035910387-fea47794261f'),
      ],
    },
    features: [
      {
        title: 'Degustação por scroll',
        text: 'As notas olfativas aparecem em camadas conforme o scroll — saída, coração e fundo — com micro-animações que dão tempo de "sentir" cada uma.',
        image: unsplash('photo-1587017539504-67cfbddac569'),
      },
      {
        title: 'Checkout Mercado Pago',
        text: 'PIX, cartão e boleto sem tirar o cliente da atmosfera da marca: o checkout herda a paleta do capítulo e conclui em uma única tela.',
        image: unsplash('photo-1615634260167-c8cdede054de'),
      },
    ],
    ticker: [
      'Páginas-capítulo',
      'Notas em camadas',
      'Paleta por fragrância',
      'Mercado Pago',
      'PIX · Cartão · Boleto',
      'Storytelling olfativo',
      'Texturas macro',
      'Movimento lento',
    ],
    carousel: {
      title: 'As fragrâncias',
      text: 'Arraste para conhecer cada capítulo da casa.',
      images: [
        unsplash('photo-1541643600914-78b084683601'),
        unsplash('photo-1594035910387-fea47794261f'),
        unsplash('photo-1587017539504-67cfbddac569'),
        unsplash('photo-1615634260167-c8cdede054de'),
      ],
    },
    mobile: {
      title: 'Ritual em tela pequena',
      text: 'No mobile, cada fragrância vira um stories de luxo: tela cheia, uma nota por vez e o checkout a um gesto de distância.',
      images: [picsum('gluxxa-m1'), picsum('gluxxa-m2'), picsum('gluxxa-m3')],
    },
    fullBleed: {
      image: unsplash('photo-1594035910387-fea47794261f', 2400),
    },
    results: {
      text: 'O desejo construído tela a tela se converte sem atrito: o checkout nativo aceita os três meios de pagamento do país e a taxa de abandono caiu pela metade em relação à loja anterior.',
      stats: [
        { value: '−50%', label: 'Abandono de carrinho' },
        { value: '3', label: 'Meios de pagamento nativos' },
        { value: '1 tela', label: 'Para concluir a compra' },
      ],
    },
  },

  /* ────────────────────────────── STRETKAT ─────────────────────────────── */
  'stretkat-urban-gear': {
    overview: {
      text: 'Stretkat — Urban Gear é streetwear com infraestrutura de gente grande: storefront headless em Next.js sobre a Shopify Storefront API. A marca queria drops relâmpago com tráfego intenso e um visual que tema pronto nenhum entregaria.',
      role: 'Desenvolvimento front-end & Arquitetura',
      timeline: '4 meses · 2023',
      platform: 'Web · Headless commerce',
    },
    structure: {
      title: 'Arquitetura headless',
      text: 'A vitrine foi separada do motor: front em Next.js com cache agressivo e ISR para aguentar os picos de drop, e a Shopify cuidando de estoque, pedidos e pagamentos por trás.',
      image: unsplash('photo-1556906781-9a412961c28c', 2000),
    },
    design: {
      typography: [
        { name: 'Druk Wide', role: 'Nomes de drop e manchetes' },
        { name: 'Helvetica Now', role: 'Produto, preço e interface' },
      ],
      palette: {
        label: 'Cores principais',
        main: [
          { name: 'Asfalto', hex: '#161616' },
          { name: 'Concreto', hex: '#b9b9b3' },
          { name: 'Sinalização', hex: '#e8480c' },
        ],
        supportLabel: 'Cores de drop — uma por lançamento',
        support: [
          { name: 'Drop 01', hex: '#3d5afe' },
          { name: 'Drop 02', hex: '#c6ff00' },
          { name: 'Drop 03', hex: '#ff4081' },
        ],
      },
    },
    visual: {
      title: 'Design visual',
      text: 'Estética de rua sem clichê: grid tipográfico rígido, fotografia crua e contagem regressiva como elemento central. Nos drops, a home inteira vira um cartaz do lançamento.',
      images: [
        unsplash('photo-1552346154-21d32810aba3'),
        unsplash('photo-1523398002811-999ca8dec234'),
      ],
    },
    features: [
      {
        title: 'Drops com contagem regressiva',
        text: 'Cada lançamento tem página própria com countdown sincronizado no servidor. No zero, o estoque abre para todos ao mesmo tempo — sem F5.',
        image: unsplash('photo-1520975954732-35dd22299614'),
      },
      {
        title: 'Cache pronto para pico',
        text: 'ISR + cache em CDN mantêm a vitrine estática até o segundo do drop. O checkout continua na Shopify, que aguenta o tranco de pagamento.',
        image: unsplash('photo-1529374255404-311a2a4f1fd9'),
      },
    ],
    ticker: [
      'Headless commerce',
      'Drops relâmpago',
      'Contagem regressiva',
      'Cache em CDN',
      'Shopify API',
      'ISR',
      'Tráfego de pico',
      'Estoque sincronizado',
    ],
    carousel: {
      title: 'Os drops',
      text: 'Arraste para percorrer os lançamentos da marca.',
      images: [
        unsplash('photo-1552346154-21d32810aba3'),
        unsplash('photo-1520975954732-35dd22299614'),
        unsplash('photo-1523398002811-999ca8dec234'),
        unsplash('photo-1529374255404-311a2a4f1fd9'),
      ],
    },
    mobile: {
      title: 'O drop acontece no celular',
      text: 'A fila do drop é mobile: countdown em tela cheia, notificação de abertura e compra em três toques antes de esgotar.',
      images: [picsum('stretkat-m1'), picsum('stretkat-m2'), picsum('stretkat-m3')],
    },
    fullBleed: {
      image: unsplash('photo-1523398002811-999ca8dec234', 2400),
    },
    results: {
      text: 'Os drops passaram a esgotar sem derrubar o site. A vitrine própria deu à marca liberdade visual total sem abrir mão do back-office da Shopify — o melhor dos dois mundos.',
      stats: [
        { value: '100%', label: 'Uptime nos drops' },
        { value: '3 toques', label: 'Da home ao checkout' },
        { value: 'Sold out', label: 'Todos os lançamentos' },
      ],
    },
  },
}

export function getCaseStudy(slug) {
  return caseStudies[slug] ?? null
}
