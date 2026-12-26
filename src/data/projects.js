/*
 * Dados dos projetos reais do Leandro.
 * Cada projeto vira uma rota própria (/:slug), como na referência
 * (drukarov.com → ./rsbank, ./crave).
 * Imagens de apoio dos estudos de caso: Unsplash (banco gratuito).
 */
export const projects = [
  {
    slug: 'gloria-eliza',
    destaque: true, // selo na lista de projetos
    title: 'GLÓRIA ELIZA',
    tagline: 'Site e galeria de venda de fotos de uma fotógrafa',
    category: 'Site autoral · Venda de fotos',
    area: 'Sites',
    year: '2026',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'GSAP', 'Supabase', 'Vercel'],
    device: 'web',
    image: '/projects/gloria-eliza/hero.webp',
    liveUrl: 'https://gloriaelizaphoto.online',
    intro:
      'Um site com a cara da fotógrafa Glória Eliza e um processo completo de venda: a marca ganha valor e presença na internet, e cada ensaio vira uma venda organizada, da escolha das fotos à entrega, sem troca de mensagens com números de arquivo.',
    challenge:
      'O trabalho da Glória vivia em slides e no Instagram, misturado ao resto do feed. Quem queria contratar precisava perguntar serviços e valores por mensagem. E depois do ensaio não havia um processo: escolher fotos significava listas de números de arquivo, dúvidas sobre o que estava incluído e medo de as fotos serem copiadas antes do pagamento.',
    solution:
      'Duas pontas resolvidas juntas. O site trata cada foto como obra e reúne trabalho, serviços, valores e contato num endereço só dela. A galeria dá a cada cliente um link próprio para escolher as fotos com o valor sempre à vista, e um painel simples mostra à Glória só o próximo passo de cada sessão.',
  },
  {
    slug: 'lins-perfumaria',
    title: 'LINS PERFUMARIA',
    tagline: 'Catálogo online de uma perfumaria com 5 lojas',
    category: 'Catálogo online · Varejo',
    area: 'Lojas e catálogos',
    year: '2026',
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'Lenis', 'Supabase', 'WhatsApp'],
    device: 'web',
    image: '/projects/lins-perfumaria/hero.webp',
    intro:
      'A Lins Perfumaria cresceu para cinco cidades em Pernambuco, mas ainda vendia pelo status do WhatsApp e por stories que somem em 24 horas. Criei uma vitrine online com 255 produtos reais, busca e filtros, e uma sacola que envia o pedido pronto para o WhatsApp da loja mais perto — com um painel para o dono atualizar tudo pelo celular.',
    challenge:
      'Centenas de produtos nas prateleiras, mas o cliente só conhecia o que aparecia no story do dia. O status virava uma sequência de fotos que ninguém acompanhava, as vendedoras respondiam "tem esse?" e "quanto custa?" o dia inteiro em cinco números diferentes, e quem procurava "perfumaria em Palmares" no Google não encontrava a loja. Uma empresa de 5 cidades ainda vendia como uma loja única, no improviso das redes.',
    solution:
      'Um site que faz a parte chata — mostrar, organizar e calcular — e entrega o cliente pronto para fechar. Sem cadastro e sem pagamento online, porque o público da Lins compra pelo WhatsApp, paga no Pix e gosta de falar com a vendedora. A conversa agora já começa com o pedido e a loja definidos.',
  },
  {
    slug: 'bell-modas',
    title: 'BELL MODAS',
    tagline: 'Site e loja online de uma loja de moda masculina',
    category: 'Moda masculina · Loja online',
    area: 'Lojas e catálogos',
    year: '2026',
    stack: ['React', 'Vite', 'Framer Motion', 'Vercel'],
    device: 'web',
    image: '/projects/bell-modas/hero.webp',
    cover: '/projects/bell-modas/capa.webp',
    intro:
      'A Bell Modas é a primeira loja 100% masculina de Palmares-PE e vendia só pelo Instagram e pela loja física. O projeto deu à marca uma vitrine própria, aberta o dia todo, que transmite o padrão da loja e termina no WhatsApp com o pedido pronto.',
    challenge:
      'Em 10 anos, a Bell Modas construiu nome na cidade e reuniu 28,5 mil seguidores. Mas, no feed, um produto novo empurra o anterior para baixo, e quem quer ver as opções precisa rolar ou perguntar um a um. A qualidade que o cliente sente na loja não aparecia por inteiro na internet.',
    solution:
      'Um endereço próprio que a marca controla e pode divulgar: o cliente vê as peças de casa, sem pressa e sem precisar perguntar, descobre o que nem sabia que a loja tinha e chega ao WhatsApp com tudo escolhido. O atendimento só confirma e fecha.',
  },
  {
    slug: 'infoway-pro',
    title: 'INFOWAY PRO',
    tagline: 'Site institucional e loja de cursos de uma escola',
    category: 'Site institucional · E-commerce',
    area: 'Sites',
    year: '2026',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'GSAP', 'Framer Motion', 'Mercado Pago', 'HyperFrames'],
    device: 'web',
    image: '/projects/infoway-pro/hero.webp',
    liveUrl: 'https://infowaypro.com.br',
    intro:
      'A Infoway Pro forma profissionais em Palmares/PE desde 1998, mas o site não mostrava isso. Redesenhei tudo para que quem chega pela primeira vez entenda em segundos que a escola é séria, veja a estrutura de verdade, encontre o curso certo e consiga se matricular — e para que a própria equipe atualize o site sem depender de programador.',
    challenge:
      'O site antigo parecia um modelo pronto, igual a tantos outros: nenhuma foto real da escola, cores diferentes em cada página e nada que mostrasse 28 anos de história. Para quem está escolhendo onde estudar, isso passa insegurança. E a escola queria começar a vender cursos pela internet — algo impossível com um site que não inspirava confiança e travava quando a equipe tentava atualizar um banner.',
    solution:
      'Um site com cara de escola de verdade: a marca azul que a cidade já conhece, fotos reais das salas, oficinas e alunos, e cada página conduzindo o visitante para a decisão — conhecer a escola, achar o curso, tirar a dúvida com um consultor ou comprar online. Tudo o que muda com frequência (banners, cursos, eventos, contatos) a equipe edita sozinha num painel simples.',
  },
  {
    slug: 'a-pequena-de-ouro',
    title: 'A PEQUENA DE OURO',
    tagline: 'Site e catálogo online de uma joalheria',
    category: 'Joalheria · E-commerce',
    area: 'Lojas e catálogos',
    year: '2026',
    stack: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'WhatsApp'],
    device: 'web',
    image:
      '/projects/a-pequena-de-ouro/hero.webp',
    intro:
      'A Pequena de Ouro é uma joalheria tradicional de Palmares-PE, com mais de 50 anos, que vendia só no balcão, no Instagram e no WhatsApp. Criei um site que mostra o catálogo inteiro com fotos reais, transmite o valor de uma joalheria de alto padrão e entrega ao vendedor pedidos prontos no WhatsApp — sem mensalidade de plataforma.',
    challenge:
      'O catálogo existia, mas espalhado em fotos soltas no feed do Instagram. O cliente não conseguia ver tudo o que a loja tinha, comparar com calma nem saber o tamanho do anel. Resultado: muitas perguntas repetidas no WhatsApp, vendedor ocupado respondendo o básico e clientes desistindo antes de comprar.',
    solution:
      'Um site com cara de joalheria de capital que organiza o catálogo real em uma loja de verdade, conta a história de meio século da marca, tira as dúvidas de quem compra a distância — inclusive o tamanho do aro — e transforma a visita em um pedido organizado no WhatsApp, o canal que os clientes já usam.',
  },
  {
    slug: 'moveis-planejados',
    title: 'MÓVEIS PLANEJADOS',
    tagline: 'Sistema de projeto e orçamento para marceneiros',
    category: 'Sistema web · SaaS',
    area: 'Sistemas e apps',
    year: '2026',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Three.js', 'Supabase', 'Gemini', 'Mercado Pago', 'Vercel'],
    device: 'web',
    image: '/projects/moveis-planejados/ed-3d-aberto.webp',
    cover: '/projects/moveis-planejados/ed-3d.webp',
    intro:
      'Um sistema para o marceneiro autônomo montar o móvel com as medidas reais, mostrar ao cliente em 3D, saber exatamente quanto vai gastar de material e entregar uma proposta com cara de empresa grande — tudo no navegador, sem instalar nada e sem pagar caro por software de fábrica.',
    challenge:
      'O marceneiro que trabalha sozinho orça no caderno, desenha à mão, calcula o corte na calculadora e manda o preço por mensagem. O cliente espera dias pela resposta, não consegue imaginar como o móvel vai ficar e recebe um valor solto, sem detalhe. Um erro de medida vira chapa jogada fora. E os programas que resolvem isso são caros e feitos para fábricas.',
    solution:
      'Em vez de desenhar, o marceneiro escolhe um modelo, digita largura, altura e profundidade, e o sistema calcula cada peça. O mesmo projeto vira o 3D para o cliente, o orçamento com os preços dele, o plano de corte das chapas e uma proposta pronta para enviar — e o cliente aprova por um link.',
  },

  {
    slug: 'infoplay',
    destaque: true,
    title: 'INFOPLAY',
    tagline: 'Aplicativo gamificado para o curso de informática',
    category: 'EdTech · Mobile',
    area: 'Sistemas e apps',
    year: '2026',
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PWA'],
    device: 'mobile',
    image:
      '/projects/infoplay/home.webp',
    cover: '/projects/infoplay/capa.webp',
    intro:
      'Um aplicativo que transforma o curso de informática em jogo: o aluno estuda como num app de idiomas, compete com os colegas como num game e pratica como no computador de verdade. Feito para a Infoway Pro resolver o maior problema de qualquer curso — o aluno que some entre uma aula e outra.',
    challenge:
      'Curso de informática costuma ser apostila e aula, sem nada que puxe o aluno de volta durante a semana. Com uma aula por semana, o conteúdo esfria, a motivação cai e muitos desistem. E o professor não tem como saber quem está acompanhando de verdade.',
    solution:
      'O InfoPlay transforma o conteúdo do curso — Windows, Word, Excel, PowerPoint, segurança digital e mais — em lições curtas com pontos, ranking, desafios entre amigos e prática no computador. O aluno volta ao app todo dia porque quer, e a escola acompanha tudo por um painel próprio.',
    gallery: [
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=1600&auto=format&fit=crop',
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
