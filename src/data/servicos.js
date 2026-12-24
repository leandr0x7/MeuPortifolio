/*
 * Catálogo de serviços e regras da calculadora de orçamento (página /orcamento).
 * ▸ COMO EDITAR: preços, prazos, textos e descontos ficam todos aqui.
 *   inc = pacotes em que o extra já vem incluso; only = pacotes em que o extra existe.
 */

export const CONFIG = {
  whatsapp: '5581991436201',
  owner: 'Leandro',
  pixDiscount: 0.1, // à vista, em qualquer pacote
  comboMin: 3,
  comboDiscount: 0.05,
  minOfferRatio: 0.6,
  cardFreeUpTo: 3, // até 3x a taxa da maquininha fica comigo; de 4x em diante o cliente paga os juros
}

/* Taxa da InfinitePay por parcela (Visa/Mastercard, maquininha, recebimento em 1 dia útil).
 * Elo/Amex cobram cerca de 1 ponto a mais. Atualize se o plano ou a maquininha mudar. */
export const CARD_FEES = [3.15, 5.39, 6.12, 6.85, 7.57, 8.28, 8.99, 9.69, 10.38, 11.06, 11.74, 12.4]

/* Parcelas no cartão: sem juros até cardFreeUpTo; depois o valor sobe para eu receber o mesmo
 * total líquido (total ÷ (1 − taxa)). Parcela arredondada para cima, nunca recebo a menos. */
export function installments(total) {
  if (!(total > 0)) return []
  return CARD_FEES.map((fee, i) => {
    const n = i + 1
    const juros = n > CONFIG.cardFreeUpTo
    const each = Math.ceil(((juros ? total / (1 - fee / 100) : total) / n) * 100) / 100
    return { n, each, total: Math.round(each * n * 100) / 100, juros }
  })
}

export const BASES = [
  {
    id: 'landing', group: 'Sites e páginas', name: 'Landing page', price: 997, days: 5, plan: 'basico',
    desc: 'Uma página única para levar o visitante a uma ação.',
    plain: 'É uma página só, sem menu e sem distração. Ela existe para o visitante fazer uma única coisa: te chamar no WhatsApp, deixar o contato ou comprar.',
    items: ['1 página que funciona no celular e no computador', 'Formulário e botão de WhatsApp', 'Publicação online'],
    who: 'Quem quer divulgar uma oferta, um serviço ou um lançamento de forma rápida e com custo baixo.',
    variants: [
      { id: 'captura', name: 'Página de captura', d: 'Pede nome, e-mail ou telefone em troca de algo grátis, como um e-book, uma aula ou um cupom. Serve para montar sua lista de contatos.' },
      { id: 'vendas', name: 'Página de vendas', plus: 497, d: 'Convence e vende um produto ou serviço, com benefícios, depoimentos, garantia e botão de compra. Costuma ser mais longa e exige texto persuasivo.' },
      { id: 'conversao', name: 'Página de conversão', d: 'Foca em gerar um contato: pedir orçamento, agendar horário ou chamar no WhatsApp. Ideal para anúncios no Google e Instagram.' },
      { id: 'evento', name: 'Página de evento ou inscrição', d: 'Divulga um curso, aula ao vivo ou evento, com data, local e formulário de inscrição.' },
      { id: 'linkbio', name: 'Link na bio', d: 'Uma página com seus principais links e botões para colocar no perfil do Instagram ou TikTok.' },
    ],
    note: 'Escolher o tipo não muda o preço base, exceto a página de vendas, que inclui a redação persuasiva e mais seções.',
  },
  {
    id: 'vitrine', group: 'Sites e páginas', name: 'Vitrine para loja', price: 1647, days: 7, plan: 'basico',
    desc: 'A vitrine da sua loja na internet, com pedido pelo WhatsApp.',
    plain: 'É uma página que funciona como a vitrine da sua loja na internet. O cliente vê as peças organizadas por categoria, escolhe a que gostou e te chama no WhatsApp com a mensagem pronta. É ideal pra colocar no link da bio do Instagram.',
    items: ['Até 100 produtos organizados por categoria', 'Botão de WhatsApp em cada peça, com o nome do produto na mensagem', 'Funciona no celular e no computador, com publicação online'],
    who: 'Lojas que vendem pelo Instagram e pelo WhatsApp e querem mostrar todas as peças num lugar só, sem precisar responder "quanto custa?" uma por uma no direct.',
    variants: [
      { id: 'roupas', name: 'Loja de roupas e acessórios', d: 'Peças por categoria (vestidos, conjuntos, calçados…), com tamanhos e preço ou "sob consulta".' },
      { id: 'cosmeticos', name: 'Cosméticos e perfumaria', d: 'Produtos por marca ou linha, com descrição curta e foto.' },
      { id: 'atelie', name: 'Ateliê e produtos artesanais', d: 'Peças sob encomenda, com o cliente pedindo o orçamento pelo WhatsApp.' },
      { id: 'doceria', name: 'Lanchonete e doceria', d: 'Cardápio com fotos, com o pedido saindo direto pelo WhatsApp.' },
    ],
    note: 'Não inclui pagamento online, carrinho nem painel de edição. Pra trocar peças e preços, use um plano mensal ou peça edições avulsas. Se a loja crescer, o valor pago pode ser abatido no upgrade pra loja virtual pronta.',
  },
  {
    id: 'institucional', group: 'Sites e páginas', name: 'Site institucional', price: 2497, days: 10, plan: 'basico',
    desc: 'O endereço da sua empresa na internet.',
    plain: 'É o site que mostra quem você é, o que faz, onde fica e como falar com você. É o que o cliente procura no Google antes de comprar ou contratar.',
    items: ['3 a 6 páginas (início, sobre, serviços, contato…)', 'Preparado para aparecer no Google', 'Mapa, contato e redes sociais'],
    who: 'Empresas, profissionais autônomos, clínicas, escritórios, escolas e prestadores de serviço.',
    variants: [
      { id: 'apresentacao', name: 'Site de apresentação', d: 'O cartão de visitas digital: quem somos, o que fazemos e contato, em poucas páginas.' },
      { id: 'servicos', name: 'Site de serviços', d: 'Uma página para cada serviço, com explicação, perguntas frequentes e pedido de orçamento.' },
      { id: 'portfolio', name: 'Portfólio', d: 'Galeria dos seus trabalhos, para fotógrafos, arquitetos, designers e artistas.' },
      { id: 'catalogo', name: 'Catálogo sem compra online', d: 'Mostra seus produtos e o cliente pede pelo WhatsApp. Bom para restaurantes, ateliês e lojas locais.' },
      { id: 'instituicao', name: 'Site de instituição', d: 'Para igrejas, escolas, ONGs e associações, com eventos, notícias e formas de contribuir.' },
    ],
    note: 'Todos os tipos funcionam bem no celular e aparecem no Google com o nome do seu negócio.',
  },
  {
    id: 'blog', group: 'Sites e páginas', name: 'Site com blog e painel', price: 4497, days: 15, plan: 'intermediario',
    desc: 'Você mesmo publica novidades, textos e fotos.',
    plain: 'É um site institucional com uma área só sua, protegida por login e senha. Lá você escreve, coloca fotos e clica em publicar, como numa rede social, sem precisar chamar um programador.',
    items: ['Tudo do site institucional', 'Blog com categorias e busca', 'Painel de edição simples'],
    who: 'Quem quer aparecer no Google com conteúdo útil, manter o site sempre atualizado e ter autonomia.',
    variants: [
      { id: 'blogartigos', name: 'Blog de artigos e dicas', d: 'Textos que respondem dúvidas dos clientes e trazem visitas pelo Google.' },
      { id: 'noticias', name: 'Portal de novidades', d: 'Notícias, comunicados e avisos da empresa ou instituição, com data e categorias.' },
      { id: 'portfolioedit', name: 'Portfólio editável', d: 'Você adiciona e remove projetos sozinho, sem depender de ninguém.' },
      { id: 'agenda', name: 'Agenda de eventos e cursos', d: 'Você cadastra datas, vagas e links de inscrição, e o site mostra tudo organizado.' },
    ],
    note: 'Inclui uma aula rápida de uso do painel para você começar a publicar sozinho.',
  },
  {
    id: 'loja', group: 'Lojas e sistemas', name: 'Loja virtual pronta', price: 5497, days: 15, plan: 'intermediario',
    desc: 'Venda online rápido, em uma plataforma consolidada.',
    plain: 'É uma loja online montada sobre uma plataforma já testada (Nuvemshop, WooCommerce ou Shopify). Você cadastra os produtos, recebe os pedidos e o cliente paga por Pix ou cartão.',
    items: [
      'Até 100 produtos cadastrados, com fotos, variações (tamanho, cor) e estoque',
      'Painel de controle para gerenciar produtos, preços, estoque e promoções',
      'Gestão de pedidos e clientes: cada venda chega no painel com status e dados de entrega',
      'Pagamento online por Pix e cartão configurado',
      'Carrinho, checkout e cupons de desconto',
      'Avisos automáticos de pedido por e-mail para o cliente',
      'Visual adaptado à sua marca, funcionando no celular e no computador',
      'Treinamento rápido para você operar a loja sozinho',
    ],
    who: 'Quem quer começar a vender logo, com pouco investimento e sem mexer em programação.',
    extra: 'Produtos extras: + R$ 297 a cada 100 produtos',
    variants: [
      { id: 'fisicos', name: 'Produtos físicos', d: 'Roupas, cosméticos, peças e afins, com cálculo de frete e controle de estoque.' },
      { id: 'digitais', name: 'Produtos digitais', d: 'Cursos, e-books e arquivos, com entrega automática depois do pagamento.' },
      { id: 'zapcat', name: 'Catálogo com pedido no WhatsApp', d: 'O cliente monta o carrinho e finaliza a compra conversando com você.' },
      { id: 'servicospagos', name: 'Venda de serviços e agendamentos', d: 'O cliente escolhe o serviço, o horário e paga na hora.' },
    ],
    note: 'Até 100 produtos inclusos. A cada 100 produtos a mais, some R$ 297 pelo extra do passo 2. A mensalidade da plataforma (Nuvemshop, Shopify) é paga por você diretamente a ela.',
  },
  {
    id: 'lojamedida', group: 'Lojas e sistemas', name: 'Loja sob medida', price: 14997, days: 40, plan: 'sistemas', from: true,
    desc: 'Loja própria, com painel administrativo completo.',
    plain: 'É uma loja construída do zero para o seu negócio. Sem as limitações de uma plataforma pronta: preços, estoque e pedidos funcionam do seu jeito, e tudo fica sob o seu controle.',
    items: ['Catálogo, carrinho e pagamento próprios', 'Painel de pedidos, clientes e estoque', 'Pagamento e frete integrados'],
    who: 'Quem já vende e precisa de algo que a loja pronta não permite, ou quer ter tudo sob controle.',
    variants: [
      { id: 'b2b', name: 'Loja de atacado', d: 'Preço por cliente, pedido mínimo e aprovação de cadastro.' },
      { id: 'marketplace', name: 'Marketplace', d: 'Vários vendedores na mesma loja, com repasse e comissão.' },
      { id: 'assinatura', name: 'Loja com assinatura', d: 'Cobrança recorrente de planos, clubes e kits mensais.' },
      { id: 'delivery', name: 'Pedidos e delivery', d: 'Cardápio online, pedido por mesa ou entrega, com painel em tempo real.' },
      { id: 'personalizado', name: 'Produto personalizado', d: 'O cliente escolhe cor, texto ou medidas antes de comprar.' },
    ],
    note: 'O valor final depende de quantos recursos e integrações o projeto tem. Fechamos o escopo juntos antes de começar.',
  },
  {
    id: 'sistema', group: 'Lojas e sistemas', name: 'Sistema web', price: 29997, days: 75, plan: 'sistemas', from: true,
    desc: 'Sistema com login, perfis de acesso e relatórios.',
    plain: 'É um programa que roda no navegador, feito sob medida para organizar a operação: clientes, pedidos, financeiro, agenda. Cada pessoa entra com seu login e vê só o que pode ver.',
    items: ['Vários usuários com permissões', 'Dados guardados com segurança', 'Relatórios e integrações'],
    who: 'Empresas que ainda controlam tudo em planilhas e papel, ou que querem vender um sistema por assinatura.',
    variants: [
      { id: 'gestao', name: 'Sistema de gestão', d: 'Clientes, vendas, estoque e financeiro em um só lugar.' },
      { id: 'agendamento', name: 'Agendamento online', d: 'Clínicas, salões e escritórios com agenda, lembretes e cobrança.' },
      { id: 'multiloja', name: 'Pedidos e delivery multiloja', d: 'Várias lojas na mesma plataforma, cada uma com seu painel.' },
      { id: 'portal', name: 'Portal do cliente', d: 'Área logada onde seu cliente acompanha pedidos, boletos e documentos.' },
      { id: 'saas', name: 'Sistema por assinatura', d: 'Um sistema seu vendido para várias empresas, com planos e cobrança recorrente.' },
    ],
    note: 'Projetos grandes podem ser divididos em etapas, com entregas e pagamentos parciais.',
  },
  {
    id: 'extensao', group: 'Soluções menores e mais em conta', name: 'Extensão de navegador', price: 697, days: 7, plan: null, from: true,
    desc: 'Um botão no Chrome ou Edge que faz o trabalho repetitivo.',
    plain: 'É um pequeno programa que você instala no navegador e ganha um botão ao lado da barra de endereço. Ele faz tarefas repetitivas por você, dentro de qualquer site.',
    items: ['Extensão para Chrome e Edge', 'Instalação e orientação de uso', 'Ajustes após a entrega'],
    who: 'Quem perde tempo copiando e colando dados, preenchendo os mesmos formulários ou conferindo informações em sites.',
    variants: [
      { id: 'formularios', name: 'Preenchimento automático', d: 'Preenche formulários e cadastros com um clique.' },
      { id: 'coletor', name: 'Coletor de dados', d: 'Captura informações da página e envia para uma planilha ou sistema.' },
      { id: 'atalhos', name: 'Atalhos e respostas prontas', d: 'Textos e comandos rápidos para atendimento e vendas.' },
      { id: 'integracao', name: 'Ligação com seu sistema', d: 'Leva dados da tela do navegador para o sistema que você já usa.' },
    ],
    note: 'Pode ser de uso interno, sem publicar na loja do Chrome.',
  },
  {
    id: 'automacao', group: 'Soluções menores e mais em conta', name: 'Automação de processos', price: 497, days: 4, plan: null, from: true,
    desc: 'Ferramentas conversando entre si, sem trabalho manual.',
    plain: 'É ligar os programas que você já usa para o trabalho repetitivo acontecer sozinho: o pedido chegou, a mensagem sai, a planilha atualiza, o financeiro é avisado.',
    items: ['Mapeamento do processo', 'Fluxo automatizado e testado', 'Explicação simples de uso'],
    who: 'Quem faz as mesmas tarefas todo dia e quer ganhar tempo sem trocar de ferramentas.',
    variants: [
      { id: 'zapauto', name: 'WhatsApp automático', d: 'Respostas, avisos de pedido e lembretes de cobrança.' },
      { id: 'planilha', name: 'Planilhas e relatórios', d: 'Dados organizados e relatórios enviados por e-mail na hora marcada.' },
      { id: 'integracaosis', name: 'Integração entre sistemas', d: 'Loja, nota fiscal e financeiro trocando informação sozinhos.' },
      { id: 'leads', name: 'Captação de contatos', d: 'Quem preenche o formulário já entra na sua lista e recebe uma resposta.' },
    ],
    note: 'O valor parte de uma automação simples. Fluxos com várias etapas são orçados conforme o tamanho.',
  },
  {
    id: 'ferramenta', group: 'Soluções menores e mais em conta', name: 'Ferramenta web', price: 897, days: 7, plan: 'basico', from: true,
    desc: 'Uma ferramenta simples e específica, direto no navegador.',
    plain: 'É uma aplicação pequena que resolve um problema só: uma calculadora, um gerador de orçamento, um conversor. Não precisa de cadastro e, como esta página, funciona na hora.',
    items: ['Funciona no celular e no computador', 'Visual com a sua marca', 'Publicação com endereço próprio'],
    who: 'Quem quer uma solução rápida e barata, para usar na empresa ou oferecer aos clientes como atrativo.',
    variants: [
      { id: 'calculadora', name: 'Calculadora ou simulador', d: 'Preços, financiamentos, frete ou qualquer conta do seu negócio.' },
      { id: 'orcamento', name: 'Gerador de orçamento ou documento', d: 'O cliente escolhe e recebe o valor e um PDF pronto.' },
      { id: 'formcalc', name: 'Formulário inteligente', d: 'Perguntas que mudam conforme as respostas e já calculam o resultado.' },
      { id: 'painel', name: 'Painel simples de dados', d: 'Importa uma planilha e mostra gráficos e totais.' },
    ],
    note: 'Se precisar de login ou vários usuários, o caminho certo é o sistema web.',
  },
]

export const ADDONS = [
  { id: 'gateway', name: 'Pagamento online', price: 997, days: 3, unit: 'un', multi: false, inc: ['loja', 'lojamedida'], desc: 'Pix e cartão direto no seu site.' },
  { id: 'frete', name: 'Cálculo de frete', price: 597, days: 2, unit: 'un', multi: false, inc: ['lojamedida'], desc: 'Correios e transportadoras calculados na hora da compra.' },
  { id: 'produtos', name: 'Mais 100 produtos cadastrados', price: 297, days: 1, unit: '100 produtos', multi: true, inc: [], only: ['loja'], desc: 'A loja virtual pronta inclui 100 produtos. A cada 100 a mais, o acréscimo é este.', why: 'Disponível só com a loja virtual pronta.' },
  { id: 'zap', name: 'WhatsApp e e-mail automáticos', price: 1497, days: 4, unit: 'un', multi: false, inc: [], desc: 'Respostas automáticas, avisos de pedido e acompanhamento de contatos.' },
  { id: 'seo', name: 'Aparecer melhor no Google', price: 997, days: 3, unit: 'un', multi: false, inc: [], desc: 'Site mais rápido e preparado para subir nas buscas.' },
  { id: 'dominio', name: 'Endereço e e-mail profissional', price: 297, days: 1, unit: 'un', multi: false, inc: ['lojamedida', 'sistema'], desc: 'Configuro tudo para você usar contato@suaempresa.com.br.' },
  { id: 'pagina', name: 'Página extra', price: 297, days: 1, unit: 'pág', multi: true, inc: [], desc: 'Quantas páginas a mais você precisar.' },
  { id: 'treino', name: 'Treinamento para sua equipe', price: 147, days: 0, unit: 'h', multi: true, inc: [], desc: 'Aulas práticas para você operar o site ou sistema sozinho.' },
  { id: 'hora', name: 'Horas de desenvolvimento avulso', price: 97, days: 1, unit: 'h', multi: true, inc: [], desc: 'Para ajustes, integrações ou funções que não estão na lista.' },
]

/* Extras oferecidos na proposta, por tipo de projeto: o que mais combina vem primeiro,
 * e o que não faz sentido (ex.: frete em site institucional) fica fora da lista. */
const EXTRAS_POR_TIPO = {
  juridico: ['pagina', 'dominio', 'seo', 'treino', 'hora'],
  landing: ['seo', 'dominio', 'pagina', 'zap', 'gateway', 'hora'],
  vitrine: ['seo', 'dominio', 'zap', 'gateway', 'frete', 'pagina', 'treino', 'hora'],
  institucional: ['pagina', 'seo', 'dominio', 'zap', 'treino', 'hora'],
  blog: ['seo', 'dominio', 'pagina', 'treino', 'zap', 'hora'],
  loja: ['produtos', 'frete', 'seo', 'zap', 'dominio', 'treino', 'pagina', 'hora'],
  lojamedida: ['seo', 'zap', 'treino', 'pagina', 'hora'],
  sistema: ['treino', 'zap', 'gateway', 'hora'],
  extensao: ['treino', 'hora'],
  automacao: ['zap', 'treino', 'hora'],
  ferramenta: ['dominio', 'seo', 'treino', 'hora'],
}

/* Pacotes de uma proposta: o id do catálogo ou, em propostas antigas, o nome igual ao do pacote. */
export const pacotesDe = (itens) => [...new Set(itens.map((i) => i.pacote || BASES.find((b) => b.name === i.nome)?.id).filter(Boolean))]

/* Extras para oferecer numa proposta, já na ordem certa. Item escrito à mão, sem pacote: deduz pelo texto. */
export function extrasPara(itens, projeto = '') {
  const texto = [projeto, ...itens.flatMap((i) => [i.nome, i.desc])].join(' ')
  let tipos = pacotesDe(itens)
  if (/jur[ií]dic|advoca|advogad/i.test(texto)) tipos = ['juridico']
  else if (!tipos.length) {
    const nomes = [projeto, ...itens.map((i) => i.nome)].join(' ')
    tipos = [/loja|vitrine|cat[aá]logo|e-?commerce/i.test(nomes) ? 'vitrine' : /sistema/i.test(nomes) ? 'sistema' : 'institucional']
  }
  const jaTem = new Set(itens.map((i) => (i.nome || '').trim().toLowerCase()))
  return [...new Set(tipos.flatMap((t) => EXTRAS_POR_TIPO[t] || EXTRAS_POR_TIPO.institucional))]
    .map((id) => ADDONS.find((a) => a.id === id))
    .filter((a) => !jaTem.has(a.name.toLowerCase()))
}

export const PLANS = [
  { id: 'basico', name: 'Básico', price: 147, desc: 'Hospedagem, backup e pequenas edições.' },
  { id: 'intermediario', name: 'Intermediário', price: 347, desc: 'Básico + atualizações, monitoramento e suporte por WhatsApp.' },
  { id: 'sistemas', name: 'Sistemas', price: 897, desc: 'Intermediário + correções, tempo de resposta garantido e melhorias mensais.' },
]

export const PRESETS = [
  { id: 'divulgar', label: 'Divulgar meu negócio', base: 'institucional', add: { seo: 1, dominio: 1 } },
  { id: 'vender', label: 'Vender produtos online', base: 'loja', add: { frete: 1 } },
  { id: 'sistema', label: 'Organizar minha empresa num sistema', base: 'sistema', add: {} },
  { id: 'automatizar', label: 'Automatizar tarefas repetitivas', base: 'automacao', add: {} },
  { id: 'pagina', label: 'Só uma página', base: 'landing', add: {} },
]

/* ─── cálculo do orçamento (puro: recebe o estado, devolve linhas e totais) ─── */
const available = (a, base) => !a.only || (base && a.only.includes(base))

export function computeQuote({ base: baseId, variant = {}, add = {}, plan: planId, pix }) {
  const base = BASES.find((b) => b.id === baseId)
  const lines = []
  let baseCost = 0
  let days = 0
  if (base) {
    baseCost = base.price
    days += base.days
    lines.push({ t: base.name + (base.from ? ' (a partir de)' : ''), v: base.price, kind: 'base' })
    const v = variant[base.id] && base.variants.find((x) => x.id === variant[base.id])
    if (v) {
      baseCost += v.plus || 0
      lines.push({ t: 'Tipo: ' + v.name, v: v.plus || 0, kind: 'base' })
    }
  }
  let addonsSub = 0
  let paidCount = 0
  for (const a of ADDONS) {
    const q = available(a, baseId) ? add[a.id] || 0 : 0
    if (!q) continue
    const included = base && a.inc.includes(base.id)
    const cost = included ? 0 : a.price * q
    if (!included) paidCount++
    addonsSub += cost
    days += Math.ceil(a.days * q * (a.multi && a.unit === 'pág' ? 0.5 : 1))
    lines.push({ t: (a.multi ? q + '× ' : '') + a.name + (included ? ' (incluso)' : ''), v: cost, kind: 'addon' })
  }
  const combo = paidCount >= CONFIG.comboMin ? addonsSub * CONFIG.comboDiscount : 0
  if (combo) lines.push({ t: 'Desconto combo (5% nos extras)', v: -combo, disc: true })
  const subtotal = baseCost + addonsSub - combo
  const pixOff = pix ? subtotal * CONFIG.pixDiscount : 0
  if (pixOff) lines.push({ t: `Desconto à vista (${CONFIG.pixDiscount * 100}%)`, v: -pixOff, disc: true })
  const plan = PLANS.find((p) => p.id === planId) || null
  return { base, lines, total: subtotal - pixOff, plan, days }
}

export const isAvailable = available

/* "2.000,50" → 2000.5 ; vazio ou inválido → NaN */
export function parseMoney(s) {
  s = (s || '').replace(/[^\d.,]/g, '')
  if (!s) return NaN
  const n = parseFloat(s.replace(/\./g, '').replace(',', '.'))
  return isFinite(n) ? n : NaN
}
