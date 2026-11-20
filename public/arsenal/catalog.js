/* ============================================================================
   CATÁLOGO DO ARSENAL
   Para adicionar um elemento:
   1. Crie elements/<id>.html (arquivo único, autocontido)
   2. Adicione um objeto aqui com o mesmo id
   Campos: id, title, type, niches[], level (Iniciante|Intermediário|Avançado),
           free (bool), desc, tech[], prompt, study[[título, texto]], try
   As REGRAS TÉCNICAS são anexadas automaticamente ao prompt (app.js).
   ========================================================================== */
window.CATALOG = [

/* ============================== HERO ============================== */
{
  id: 'hero-aurora', title: 'Hero Aurora IA', type: 'Hero', niches: ['SaaS & IA', 'Agência'], level: 'Intermediário', free: false,
  desc: `Hero escuro para SaaS/IA com aurora de luzes desfocadas, headline palavra por palavra com blur, botão com brilho e mockup de dashboard que "pousa" em 3D.`,
  tech: ['CSS keyframes', '@property', 'filter: blur', 'mask-image', 'split text', 'SVG stroke draw', 'perspective 3D'],
  prompt: `Crie uma hero section para um SaaS de IA chamado "Nexa", tela cheia, fundo #05060a.

ESTRUTURA
1. Navbar (largura máx. 1200px): logo "Nexa" com um quadrado de 22px (cantos 7px) preenchido por conic-gradient (#7c5cff, #22d3ee, #f472b6); links "Produto", "Soluções", "Preços", "Docs" em #9aa3b8; botão "Entrar" pill com borda branca 15% e fundo branco 4%.
2. Conteúdo centralizado: pill "Novo · Agentes autônomos 2.0 →" (tag "Novo" com gradiente #7c5cff → #22d3ee); H1 "Construa produtos com IA na velocidade do pensamento" (as 3 últimas palavras em gradiente #22d3ee → #7c5cff → #f472b6 com background-clip:text); subtítulo "Automatize fluxos, analise dados e lance features em dias — não meses. Uma plataforma, todos os seus agentes."; dois botões: "Começar grátis →" (branco, texto escuro) e "▶ Ver demo" (ghost com vidro).
3. Abaixo, um mockup de janela de app (máx. 1080px, raio 18px, vidro escuro com backdrop-filter blur 20px e sombra roxa grande): barra com 3 bolinhas e URL "nexa.app/dashboard"; sidebar com 6 barras skeleton; 3 KPIs ("Tarefas automatizadas 48.291 +32% este mês", "Tempo economizado 1.204h +18%", "Agentes ativos 36 +6 novos"); gráfico SVG de linha com stroke em gradiente e área preenchida embaixo.

VISUAL
- Fonte Inter Tight (400–700). Texto #f5f7ff, secundário #9aa3b8.
- Fundo "aurora": 3 círculos de 45vmax (#7c5cff, #22d3ee, #f472b6) dentro de um contêiner com filter blur(90px) saturate(140%), opacidade .7, mix-blend-mode screen.
- Grid de linhas a cada 56px (branco 6%) com mask-image radial que some nas bordas.

ANIMAÇÕES (easing padrão cubic-bezier(.16,1,.3,1))
- Aurora: cada círculo flutua (translate + scale) em loop alternate de 18s, 22s e 26s com delays negativos.
- Navbar: fade vindo de cima (.9s).
- Pill: borda gradiente girando sem parar (conic-gradient com ângulo animado via @property, 4s linear).
- H1: split por palavra com JS; cada palavra sobe de translateY(105%) com blur(8px)→0 e opacidade 0→1 dentro de uma máscara overflow hidden; duração 1.1s, delay .25s + 70ms por palavra. Preserve aria-label com a frase original.
- Subtítulo e botões: fade-up de 18px com delays .95s e 1.1s.
- Botão primário: no hover, uma faixa de brilho diagonal atravessa (translateX -100% → 100%, .8s) e o botão sobe 2px.
- Mockup: começa em perspective(1200px) rotateX(24deg) translateY(80px) scale(.94) com opacidade 0 e "pousa" em 1.6s com delay 1.1s.
- Gráfico: a linha se desenha com stroke-dashoffset (pathLength=1) em 2.2s após 2s; a área faz fade depois.

RESPONSIVO: abaixo de 760px esconda os links, a sidebar do mockup e o 3º KPI.`,
  study: [
    [`Aurora com blur gigante`, `Três círculos sólidos com <code>filter: blur(90px)</code> aplicado no contêiner viram manchas de luz. <code>mix-blend-mode: screen</code> soma as cores onde se cruzam. O blur fica no pai (uma vez só) e não em cada círculo — bem mais leve.`],
    [`Borda gradiente girando`, `Dois fundos no mesmo elemento: <code>padding-box</code> com a cor sólida e <code>border-box</code> com um conic-gradient. Registrando <code>@property --a</code> como <code>&lt;angle&gt;</code>, o navegador consegue interpolar o ângulo — sem isso, variáveis CSS "pulam" de valor.`],
    [`Split text com máscara`, `Cada palavra vira <code>span.w</code> (overflow hidden) com um span interno que sobe de 105%. O delay vem de <code>calc(.25s + var(--i) * 70ms)</code> — o índice é injetado pelo JS. O <code>aria-label</code> mantém a frase legível para leitores de tela.`],
    [`Entrada 3D do mockup`, `<code>perspective()</code> dentro do transform + <code>rotateX(24deg)</code> deixa o card "deitado". Animar só transform e opacity mantém 60fps.`],
    [`Desenho de linha SVG`, `<code>pathLength="1"</code> normaliza o comprimento do path: <code>stroke-dasharray:1</code> + <code>stroke-dashoffset: 1 → 0</code> desenha a linha inteira sem medir nada no JS.`],
  ],
  try: `Troque as 3 cores da aurora para a paleta de outro nicho (ex.: verde/teal para fintech) e reduza o stagger das palavras para 40ms — sinta como a headline fica mais "nervosa".`,
},
{
  id: 'hero-clinica', title: 'Hero Clínica Estética', type: 'Hero', niches: ['Estética & Saúde'], level: 'Intermediário', free: false,
  desc: `Hero claro e sofisticado para clínicas: headline serifada revelada por linhas, blob orgânico que "respira", rosto em line-art que se desenha e cards de vidro flutuando.`,
  tech: ['clip-path circle', 'border-radius morph', 'SVG stroke draw', 'backdrop-filter', 'line mask reveal', 'múltiplas animações'],
  prompt: `Crie uma hero section para uma clínica de estética chamada "Lumière" (subtítulo do logo: "estética avançada"), fundo creme #f5efe6.

ESTRUTURA
- Navbar: logo "Lumière" em Cormorant Garamond itálico 28px com "ESTÉTICA AVANÇADA" pequeno embaixo (Manrope 10px, letter-spacing .3em); links "Tratamentos", "Resultados", "A clínica", "Contato"; link "Agendar" sublinhado.
- Grid de 2 colunas (1.05fr / .95fr), máx. 1200px.
- Esquerda: eyebrow "CLÍNICA DE ESTÉTICA AVANÇADA" com uma linha rosé de 36px antes; H1 em 3 linhas: "Sua pele," / "na sua melhor" / "versão." (as 2 últimas em itálico #c98f7c); parágrafo "Protocolos personalizados de harmonização, bioestimuladores e skincare clínico com resultados naturais — assinados por especialistas."; botão pill escuro "Agendar avaliação →" e ao lado "★ 4,9 · +1.200 pacientes atendidas".
- Direita: um blob orgânico grande (gradientes pêssego #f2c7b0 → #e9b39d → rosé #c98f7c com um brilho creme no canto), um blob menor verde-sálvia #a9b5a0 no canto inferior direito, um rosto de perfil em line-art branco (SVG, traço 1.6px) sobre o blob e 3 cards de vidro: "Harmonização facial / resultado natural", "98% de satisfação" (número grande em serif rosé) e uma pill "✦ Bioestimulador de colágeno".

VISUAL: tinta #2a211d, secundário #7a6a60. Fontes Cormorant Garamond (títulos) + Manrope (texto). Cards: fundo branco 60%, backdrop-filter blur(14px), borda branca 80%, raio 18px, sombra suave.

ANIMAÇÕES (easing cubic-bezier(.16,1,.3,1))
- Linha do eyebrow cresce com scaleX (origem esquerda).
- H1: cada linha é uma máscara (overflow hidden) e o texto sobe de translateY(110%) em 1.2s com delays .2s / .32s / .44s.
- Parágrafo e CTAs: fade-up de 16px (delays .65s e .8s).
- Botão: no hover um fundo rosé sobe de baixo (scaleY 0→1, origem bottom, .55s) e a seta anda 5px.
- Blob: revela com clip-path circle(0%) → circle(75%) em 1.6s e depois "respira" trocando o border-radius entre 3 formas orgânicas em loop de 14s (o menor em 11s).
- Rosto: o traço se desenha com stroke-dashoffset em 3.2s, após 1s.
- Cards: entram com pop (translateY 20px + scale .85; delays 1.3s / 1.5s / 1.7s) e depois flutuam ±10px em loop de 6s.

RESPONSIVO: abaixo de 860px vira 1 coluna, esconda os links e limite o visual a 420px.`,
  study: [
    [`Revelação por linhas`, `Cada linha do H1 é um <code>span</code> com <code>overflow:hidden</code>; o filho começa em <code>translateY(110%)</code>, invisível abaixo da "janela". Ao subir, parece que o texto nasce da linha de base. Delays curtos (120ms) entre linhas criam ritmo.`],
    [`Blob que respira`, `<code>border-radius</code> com 8 valores (<code>a b c d / e f g h</code>) cria formas orgânicas. Animar entre 3 combinações em loop longo (14s) dá vida sem chamar atenção. Duas animações rodam juntas: <code>reveal</code> (clip-path) e <code>morph</code>.`],
    [`Line-art que se desenha`, `Um único path SVG com <code>pathLength="1"</code>, <code>stroke-dasharray:1</code> e <code>stroke-dashoffset</code> de 1 a 0. Funciona com qualquer ícone ou ilustração de traço.`],
    [`Duas animações no mesmo elemento`, `Os cards usam <code>animation: pop ..., bob ...</code>. O "bob" tem delay = delay do pop + duração, então começa exatamente quando a entrada termina.`],
  ],
  try: `Substitua o rosto por outro traço (folha, gota, silhueta) e mude a paleta para odontologia (branco + azul-gelo + menta).`,
},
{
  id: 'hero-restaurante', title: 'Hero Restaurante', type: 'Hero', niches: ['Restaurante'], level: 'Intermediário', free: false,
  desc: `Hero quente para restaurante: headline serifada entrando letra por letra, janela em arco com tigela e vapor animado, selo giratório "Reserve sua mesa" e faixa marquee de pratos.`,
  tech: ['split por letra', 'SVG textPath', 'stroke-dasharray loop', 'clip-path inset', 'marquee CSS'],
  prompt: `Crie uma hero section para um restaurante italiano chamado "Osteria Nonna", fundo marrom quase preto #15100b, texto creme #f3e7d3, secundário #b9a68b, açafrão #e9a23b.

ESTRUTURA
- Navbar: logo "Osteria Nonna" em Fraunces itálico 26px; links "Cardápio", "Nossa história", "Eventos", "Contato"; botão "Reservar" pill com borda creme 30% (hover: fundo creme, texto escuro).
- Grid de 2 colunas (1.15fr / .85fr), máx. 1240px.
- Esquerda: eyebrow "COZINHA ITALIANA · DESDE 1987" em açafrão; H1 "Sabor que atravessa gerações" em Fraunces 300 gigante (clamp 3.2rem–6.8rem, line-height .95) com "atravessa" em itálico açafrão; parágrafo "Massas frescas feitas à mão, molhos de cozimento lento e uma carta de vinhos escolhida a dedo. Uma mesa italiana no coração da cidade."; botão açafrão "Ver cardápio" + "★ 4,8 no Google · 3.400 avaliações".
- Direita: janela em arco (proporção 3/4, border-radius 999px 999px 26px 26px) com gradiente radial de pôr do sol (dourado #f6c46b embaixo no centro → açafrão → #b5562c → #4a2216 → #24120b). Dentro, um SVG de uma tigela escura vista de lado (com borda elíptica) sobre uma "mesa" e 3 fios de vapor (paths curvos creme, traço 3px, pontas arredondadas).
- Selo circular de 132px sobreposto ao canto inferior esquerdo do arco: texto "RESERVE SUA MESA • RESERVE SUA MESA •" em volta (SVG textPath) e no centro um círculo açafrão de 60px com "↗".
- Faixa inferior full-width com bordas em cima e embaixo: marquee de pratos em Fraunces itálico ("Risoto de funghi", "Massa fresca artesanal", "Vinhos selecionados", "Tiramisù da casa", "Burrata com pesto"), separados por ✦ açafrão.

ANIMAÇÕES (easing cubic-bezier(.16,1,.3,1))
- H1 dividido por LETRA via JS (mantendo cada palavra inteira com white-space:nowrap); cada letra entra de translateY(.45em) rotate(8deg) com opacidade 0, .9s, delay .2s + 22ms por letra.
- Parágrafo e CTAs: fade-up com delays 1s e 1.15s.
- Arco: revela de baixo para cima com clip-path inset(100% 0 0 0) → inset(0) em 1.6s (mantendo o arredondamento com "round").
- Vapor: cada path com stroke-dasharray .35 .65 (pathLength=1) percorre de baixo para cima (dashoffset 1→0) aparecendo e sumindo, 3.4s linear infinito, delays 0 / 1.1s / 2.2s.
- Selo: o texto gira 360° em 14s linear infinito; no hover o círculo central gira 45° e cresce 8%.
- Marquee: 32s linear infinito (conteúdo duplicado, translateX até -50%).

RESPONSIVO: abaixo de 860px 1 coluna e esconda os links.`,
  study: [
    [`Split por letra sem quebrar palavras`, `Cada palavra vira um <code>span.word</code> com <code>white-space:nowrap</code> e, dentro dela, cada letra é um <code>span.ch</code>. Assim a linha só quebra entre palavras. O índice global <code>--i</code> faz a onda atravessar a frase toda.`],
    [`Texto em círculo`, `Um path circular dentro de <code>&lt;defs&gt;</code> e o texto em <code>&lt;textPath href="#circle"&gt;</code>. Girar o SVG inteiro com <code>rotate</code> infinito cria o selo clássico de restaurantes e agências.`],
    [`Vapor com dasharray`, `Com <code>pathLength="1"</code>, <code>stroke-dasharray:.35 .65</code> cria um traço que ocupa 35% do caminho. Animando o <code>dashoffset</code> de 1 a 0 esse traço "viaja" pelo path — mesmo princípio do ECG e de linhas de fluxo.`],
    [`Reveal com clip-path inset`, `<code>inset(100% 0 0 0)</code> recorta tudo a partir do topo. Animar até <code>inset(0)</code> revela de baixo para cima, preservando o arredondamento com <code>round</code>.`],
  ],
  try: `Troque o vapor por bolhas subindo (círculos com translateY + opacity) e transforme o projeto em um hero de cafeteria.`,
},
{
  id: 'hero-advocacia', title: 'Hero Advocacia Premium', type: 'Hero', niches: ['Advocacia'], level: 'Intermediário', free: false,
  desc: `Hero sóbrio em azul-marinho e dourado: balança da justiça desenhada traço a traço, anéis girando, headline por linhas e números com contador.`,
  tech: ['SVG stroke draw sequencial', 'transform-box', 'count-up rAF', 'scaleX/scaleY reveal', 'toLocaleString pt-BR'],
  prompt: `Crie uma hero section para o escritório "Albuquerque & Mendes — ADVOCACIA". Fundo azul-marinho com gradiente radial (#111d33 → #0b1424), texto marfim #efe9dd, dourado #c9a45c, secundário #8e99ad. Fontes Playfair Display (títulos) e Inter (texto).

ESTRUTURA
- Navbar com borda inferior dourada 15%: logo em Playfair 21px com "ADVOCACIA" pequeno embaixo (letter-spacing .42em, dourado); links "Áreas de atuação", "Escritório", "Equipe", "Contato"; botão retangular "CONSULTA" com borda dourada (hover: fundo dourado, texto marinho).
- Grid 1.2fr / .8fr, máx. 1220px.
- Esquerda: eyebrow "DIREITO EMPRESARIAL E CIVIL" com linha dourada de 48px antes; H1 em 2 linhas: "Defendemos o que" / "importa para você." ("importa" em itálico dourado), Playfair 400; parágrafo "Mais de duas décadas protegendo patrimônios, negócios e famílias com estratégia, discrição e atuação próxima em cada etapa do processo."; botão dourado retangular "FALE COM UM ESPECIALISTA" + link sublinhado "Áreas de atuação →"; 3 números separados por divisórias verticais douradas: "25+ anos de atuação", "3.800 casos conduzidos", "97% clientes satisfeitos".
- Direita: dois anéis tracejados dourados concêntricos e, dentro, uma balança da justiça em line-art dourado (traço 1.6px, pontas arredondadas): bolinha no topo, haste vertical, base dupla, braço levemente curvo, correntes em V e dois pratos.

ANIMAÇÕES (easing cubic-bezier(.16,1,.3,1))
- Linha do eyebrow: scaleX 0→1. H1: linhas sobem de 105% em 1.3s (delays .25s / .4s).
- Parágrafo, botões e números: fade-up com delays .7s, .85s e 1.1s. As divisórias crescem com scaleY.
- Números contam de 0 ao valor final em 2s (easeOutCubic) começando em 1.2s, formatados em pt-BR (3.800).
- Balança: cada parte se desenha com stroke-dashoffset (pathLength=1) em sequência: topo .5s, haste .6s, base 1s, braço 1.2s, correntes 1.6s, pratos 2s.
- Depois de desenhada (3.2s), o grupo braço + correntes + pratos balança ±2.5° em loop de 6s (transform-origin no topo da haste, transform-box: view-box).
- Anéis giram em sentidos opostos (60s e 45s).

RESPONSIVO: abaixo de 900px 1 coluna, com a balança acima do texto (320px).`,
  study: [
    [`Desenho em sequência`, `Cada parte da balança é um path separado com seu próprio <code>--d</code> (delay). O resultado parece alguém desenhando: primeiro a estrutura, depois os detalhes. Ordem e ritmo contam uma história.`],
    [`Girar um grupo SVG no ponto certo`, `<code>transform-box: view-box</code> faz o <code>transform-origin</code> usar as coordenadas do viewBox (100px 50px = topo da haste). Sem isso, o elemento gira em torno do lugar errado.`],
    [`Count-up com easing`, `requestAnimationFrame + <code>1 - (1-p)³</code> (easeOutCubic): o número sobe rápido e desacelera no final, como se "assentasse". <code>toLocaleString('pt-BR')</code> formata 3800 como 3.800.`],
    [`Linhas que crescem`, `Divisórias e detalhes animados com <code>scaleX/scaleY</code> a partir de uma origem (<code>transform-origin: left/top</code>) — muito mais leve que animar width/height.`],
  ],
  try: `Troque a balança por outro símbolo (coluna grega, martelo) e aplique a paleta verde-escuro + bronze para um escritório de contabilidade.`,
},
{
  id: 'hero-fitness', title: 'Hero Academia Kinetic', type: 'Hero', niches: ['Fitness'], level: 'Intermediário', free: false,
  desc: `Hero agressivo para academias: tipografia gigante condensada entrando de lados alternados com skew, faixas inclinadas em marquee, ECG pulsando e contadores.`,
  tech: ['kinetic typography', 'skewX', 'marquee duplo', 'stroke-dasharray loop', 'translate vs transform', 'count-up'],
  prompt: `Crie uma hero section para a academia "IRONBOX" (com "BOX" em verde-limão). Fundo #0a0a0a, verde-limão #c6ff00, branco #f5f5f5, cinza #8a8a8a. Fontes Anton (display) e Inter.

ESTRUTURA
- Navbar: logo em Anton 28px; links "Modalidades", "Planos", "Coaches", "Unidades" (Inter 13px, 600, uppercase, letter-spacing .12em; hover limão).
- Grid de 2 colunas (texto | stats), máx. 1280px.
- Esquerda: tag "ACADEMIA • CROSS • FUNCIONAL" (limão, letter-spacing .3em); H1 em 3 linhas, Anton uppercase gigante (clamp 4.2rem–11.5rem, line-height .86): "SUPERE" / "SEUS" (limão) / "LIMITES"; botão retangular limão com skewX(-10deg) e texto desinclinado: "AULA EXPERIMENTAL GRÁTIS →".
- Direita: stats com borda esquerda limão de 3px: "+1.500 alunos ativos", "24h aberto todos os dias"; card escuro #111 "FREQUÊNCIA 142 BPM" com uma linha de ECG em SVG.
- Rodapé da hero, atrás do conteúdo: duas faixas largas inclinadas — uma limão (rotate -4deg) com "TREINO ✕ FORÇA ✕ FOCO ✕ DISCIPLINA ✕" em preto e outra escura (rotate 3deg) com "FORÇA ✕ FOCO ✕ DISCIPLINA ✕ RESULTADO ✕" só em contorno (-webkit-text-stroke 1px #5a5a5a).

ANIMAÇÕES
- H1: cada linha é uma máscara; linhas ímpares entram da esquerda (translateX -110%) e pares da direita (110%) com skewX(-18deg) → 0, 1.1s cubic-bezier(.85,0,.15,1), delays .15s / .3s / .45s.
- Botão: entra com fade + 20px usando a propriedade CSS "translate" (para não conflitar com o transform do hover). Hover: fundo branco, sobe 3px, seta anda 6px.
- Stats: contam de 0 até 1.500 e 24 em 1.8s (easeOutQuart), começando em 1.2s.
- ECG: path com stroke-dasharray .35 .65 (pathLength=1) correndo em loop de 1.6s linear, com drop-shadow limão.
- Faixas: marquee infinito em direções opostas (26s e 32s); duplique o conteúdo via JS até cobrir 1.4x a largura da tela.

RESPONSIVO: abaixo de 860px 1 coluna, stats em 2 colunas, esconda os links.`,
  study: [
    [`Kinetic typography`, `Texto grande que se move com intenção. Aqui cada linha vem de um lado e o <code>skewX</code> dá sensação de velocidade (como um motion blur). O easing <code>cubic-bezier(.85,0,.15,1)</code> é um corte seco: arranca e freia forte.`],
    [`transform vs translate`, `Se a entrada e o hover usam <code>transform</code>, a animação "trava" o hover. Solução moderna: entrada com a propriedade individual <code>translate</code> e hover com <code>transform</code> — elas se somam.`],
    [`Faixas com marquee`, `Cada faixa tem <code>overflow:hidden</code> e um trilho <code>width:max-content</code> com conteúdo duplicado, animado até <code>translateX(-50%)</code>. Na metade está idêntico ao início: loop perfeito.`],
    [`Texto só contorno`, `<code>color:transparent</code> + <code>-webkit-text-stroke</code> cria tipografia vazada — ótima como camada de fundo que não compete com o título.`],
  ],
  try: `Mude a paleta para laranja #ff5b1f + preto e teste 4 linhas no título ("TREINE / COMO / UM / ATLETA") ajustando o line-height.`,
},
{
  id: 'hero-lancamento', title: 'Hero Lançamento (Infoproduto)', type: 'Hero', niches: ['Infoproduto'], level: 'Intermediário', free: false,
  desc: `Hero de página de vendas: barra de urgência com contagem regressiva animada, headline com gradiente em movimento, VSL com ripple no play, CTA pulsando e prova social.`,
  tech: ['countdown JS', 'reflow para reiniciar animação', 'gradient text animado', 'ripple ::before/::after', 'box-shadow pulse', 'stagger pop'],
  prompt: `Crie a hero de uma página de vendas de curso (infoproduto). Fundo #0b0614 com brilho radial roxo no topo, texto #f6f2ff, secundário #a69cbc, gradiente da marca laranja #ff6a3d → rosa #ff2e88 → roxo #8b5cf6. Fonte Sora (400–800).

ESTRUTURA
- Barra de urgência no topo com gradiente laranja→rosa: "🔥 TURMA 07 · inscrições encerram em" + contador com 4 caixas (dias, horas, minutos, segundos — ex.: "03d 14h 22m 09s") com fundo preto 25%.
- Conteúdo centralizado (máx. 1000px): pill "● Método validado por +2.300 alunos" (bolinha verde #3dff9a com glow); H1 "Do zero ao seu primeiro cliente em 30 dias" com "primeiro cliente" em texto gradiente; subtítulo "O passo a passo completo para criar, posicionar e vender seu serviço digital — mesmo sem audiência e sem experiência."
- Card de vídeo (VSL) 16:9, máx. 760px, raio 22px, fundo com manchas rosa/roxo e grade sutil, etiqueta "▶ Assista antes que saia do ar" e botão play branco circular de 86px no centro.
- Botão CTA grande "QUERO MINHA VAGA →" com gradiente laranja→rosa, raio 14px; abaixo "🔒 Pagamento seguro · Garantia incondicional de 7 dias".
- Prova social: 5 avatares circulares sobrepostos (iniciais sobre gradientes) + "+2.300 alunos já começaram".

ANIMAÇÕES (easing cubic-bezier(.16,1,.3,1))
- Barra desce do topo (.8s).
- Contagem regressiva real em JS (alvo = agora + 3d 14h 22m 9s). Cada número que muda refaz uma animação "tick" (entra de translateY(-70%) com fade em .45s): remova a classe, force reflow com offsetWidth e adicione de novo.
- Elementos entram em fade-up de 22px em sequência (delays .2s, .35s, .5s, .7s, .9s, 1s, 1.2s) usando a propriedade "translate" (para não conflitar com hovers).
- Texto gradiente: background-size 300% deslizando em loop de 6s linear.
- Play: dois anéis brancos (::before/::after) escalando 1 → 1.9 e sumindo em loop de 2.4s, o segundo com delay 1.2s. Hover no card: o play cresce 8%.
- CTA: glow pulsando (box-shadow com anel rosa expandindo de 0 a 12px e sumindo) em loop de 2s; hover sobe 3px e escala 1.02.
- Avatares: pop de scale(0) com stagger de 90ms após 1.4s.`,
  study: [
    [`Reiniciar uma animação CSS`, `Para a mesma animação rodar de novo a cada segundo: remover a classe, ler <code>el.offsetWidth</code> (força o navegador a recalcular o layout — "reflow") e adicionar a classe outra vez.`],
    [`Texto com gradiente em movimento`, `<code>background-clip:text</code> + <code>color:transparent</code> pinta o texto com o fundo. Com <code>background-size:300%</code> e animando <code>background-position</code>, as cores desfilam pelas letras.`],
    [`Ripple infinito`, `Dois pseudo-elementos com a mesma animação (scale + opacity) e metade da duração de delay no segundo: sempre há um anel saindo — o olho é puxado para o play.`],
    [`Pulso de CTA`, `Animar <code>box-shadow</code> de <code>0 0 0 0</code> a <code>0 0 0 12px</code> com alpha indo a 0 cria um "batimento". Use só no CTA principal: urgência em tudo vira ruído.`],
  ],
  try: `Quando o contador zerar, troque o texto da barra para "Inscrições encerradas" e desabilite o CTA com uma transição de cor.`,
},

/* ============================== LANDING PAGE ============================== */
{
  id: 'lp-clinica', title: 'Landing Page Clínica Estética', type: 'Landing page', niches: ['Estética & Saúde'], level: 'Avançado', free: false,
  desc: `Template completo: hero animado, marquee de tratamentos, cards com hover, antes/depois arrastável, números, depoimentos, FAQ, CTA final e WhatsApp flutuante.`,
  tech: ['IntersectionObserver', '@property --pos', 'clip-path antes/depois', 'count-up', 'grid accordion', 'sticky glass nav'],
  prompt: `Crie uma landing page completa para a clínica de estética "Lumière — estética avançada". Paleta: creme #f5efe6, creme 2 #efe6da, tinta #2a211d, cinza #7a6a60, linhas #e2d6c8, rosé #c98f7c, pêssego #f2c7b0, sálvia #a9b5a0, WhatsApp #25d366. Fontes: Cormorant Garamond (títulos; itálicos em rosé) e Manrope (texto). Easing padrão cubic-bezier(.16,1,.3,1). Container de 1200px.

SEÇÕES
1. Navbar fixa: logo itálico "Lumière" + "ESTÉTICA AVANÇADA"; links Tratamentos, Resultados, Depoimentos, Dúvidas (sublinhado que entra pela esquerda e sai pela direita); botão "Agendar →". Depois de 30px de scroll ganha fundo creme 80% com blur e linha inferior.
2. Hero (100vh, 2 colunas): eyebrow com linha; H1 "Sua pele, / na sua melhor / versão." revelado por linhas (máscara, translateY 110%→0, delays .2/.32/.44s); parágrafo; botão "Agendar avaliação →" (fundo rosé sobe no hover) + "★ 4,9 · +1.200 pacientes atendidas". Direita: blob orgânico pêssego→rosé que revela com clip-path circle e muda de forma (border-radius) em loop de 14s, blob sálvia menor, rosto de perfil em line-art branco que se desenha e 2 cards de vidro flutuando ("Harmonização facial / resultado natural", "98% de satisfação / pesquisa 2026").
3. Faixa marquee (fundo creme 2) com tratamentos em serif itálico separados por ✦: Harmonização facial, Bioestimulador de colágeno, Toxina botulínica, Preenchimento labial, Limpeza de pele, Microagulhamento.
4. Tratamentos: título "Cuidado sob medida" + 4 cards (imagem em gradiente 4/4.4 + título serif + texto): Harmonização facial, Bioestimuladores, Skincare clínico, Lábios. Hover: card sobe 8px com sombra, imagem dá zoom 1.08 e aparece "Saiba mais →".
5. Antes/Depois (fundo creme 2): texto "Naturais, como deve ser" + comparador arrastável 5/4: camada "depois" (pele lisa e luminosa em gradiente) e "antes" (mesma base dessaturada com manchinhas) recortada por clip-path inset(0 calc(100% - var(--pos)) 0 0). Um input range invisível por cima controla --pos; alça branca vertical com um círculo "‹ ›". Ao aparecer na tela, demo automática animando --pos 50% → 28% → 70% → 50% (registre --pos com @property).
6. Números (count-up quando aparecem): 12 anos de experiência, +1.200 pacientes atendidas, 98% de satisfação, 15 protocolos exclusivos — números em serif rosé gigantes.
7. Depoimentos: "Elas contam" + 3 cards com estrelas, citação em serif 22px e nome/tratamento.
8. FAQ (grid 0fr→1fr, um aberto por vez, ícone + vira −): A avaliação é paga?, O resultado fica artificial?, Quanto tempo dura cada procedimento?, Quais formas de pagamento?
9. CTA final: bloco escuro com raio 36px, brilho rosé "respirando" atrás, "Agende sua avaliação", endereço "Rua das Flores, 123 · Jardins, São Paulo / Seg a sáb, das 9h às 20h" e botão creme "Agendar pelo WhatsApp →".
10. Rodapé simples + botão flutuante do WhatsApp (60px, verde, ícone branco) com anel pulsando.

ANIMAÇÕES DE SCROLL
- Todo bloco com data-reveal entra com fade + translateY(40px) (1s), com stagger automático de 100ms entre irmãos (o JS grava --i), via IntersectionObserver (threshold .18), uma única vez. O comparador usa a variante "clip" (revela de baixo para cima).
- O estado escondido só vale com a classe .js no <html> (progressive enhancement).

RESPONSIVO: abaixo de 960px vira 1 coluna e os cards ficam em 2 colunas; abaixo de 520px cards em 1 coluna e esconda o botão da navbar.`,
  study: [
    [`Do componente ao template`, `Uma landing é uma sequência de padrões que você já estudou: reveal por linhas, blob, marquee, cards com hover, accordion, count-up. Montar templates é combinar peças do arsenal com uma paleta e um ritmo consistentes.`],
    [`Antes/depois com clip-path`, `Duas camadas sobrepostas; a de cima é recortada por <code>clip-path: inset(0 calc(100% - var(--pos)) 0 0)</code>. Um <code>input range</code> transparente por cima dá arraste, teclado e acessibilidade de graça.`],
    [`Animar uma variável`, `Com <code>@property --pos</code> registrada como porcentagem, um @keyframes pode animar a variável — e tudo que usa <code>var(--pos)</code> (recorte e alça) se move junto. Ótimo para "demos" que ensinam a interação.`],
    [`Ritmo da página`, `Hero com a animação mais rica, seções do meio com reveals discretos e o CTA final com um único movimento contínuo (o brilho). Contraste de intensidade guia a leitura; movimento em todo lugar cansa.`],
  ],
  try: `Duplique o template para odontologia: paleta branco + azul-gelo + menta, um dente em line-art no lugar do rosto e os tratamentos clareamento, lentes, implantes e alinhadores.`,
},

/* ============================== TEXTO ============================== */
{
  id: 'text-split-reveal', title: 'Split Text Reveal (3 estilos)', type: 'Texto', niches: ['Universal'], level: 'Iniciante', free: true,
  desc: `Três jeitos clássicos de revelar títulos: letras com máscara, palavras com blur e linhas deslizando — com botão de replay e espera das fontes.`,
  tech: ['split text', 'stagger', 'overflow mask', 'filter blur', 'document.fonts.ready'],
  prompt: `Crie uma página de demonstração com 3 animações de texto empilhadas verticalmente. Fundo #0c0c0d, texto #f2f2f2, destaque #ff5c35. Fontes: Inter Tight 700 (títulos), Instrument Serif itálico (destaques) e JetBrains Mono (rótulos).

Cada bloco tem um rótulo em mono 12px cinza (#6f6f73) com o número em laranja e um título grande (clamp 2.2rem–5rem, letter-spacing -.04em):
01 — "Letras com máscara · stagger 28ms": título "Movimento que prende o olhar". Divida por letra (cada palavra num span com overflow hidden). Cada letra sobe de translateY(110%) rotate(8deg) (origem embaixo à esquerda) até o lugar em .9s, delay de 28ms por letra.
02 — "Palavras com blur · stagger 90ms": título "Cada palavra chega no tempo certo" ("no tempo certo" em Instrument Serif itálico laranja). Divida por palavra; cada uma vai de opacidade 0, blur(12px) e translateY(.25em) até o normal em 1s, delay .7s + 90ms por palavra.
03 — "Linhas deslizando · stagger 120ms": título em 2 linhas "Design que conta" / "uma história." ("história." em serif laranja). Cada linha é uma máscara; o conteúdo sobe de 100% em 1.1s, delay 1.4s + 120ms por linha.

Easing de tudo: cubic-bezier(.16,1,.3,1).
- As animações só começam depois de document.fonts.ready (adicione a classe .play no body).
- Botão fixo no canto inferior direito "↻ Repetir" (mono, pill escura) que remove .play, força reflow e adiciona de novo.
- Preserve o texto original em aria-label e marque os pedaços com aria-hidden.`,
  study: [
    [`Por que dividir o texto`, `CSS anima elementos, não letras. Envolvendo cada letra/palavra num <code>span</code> com um índice <code>--i</code>, um único keyframe + <code>animation-delay: calc(var(--i) * 28ms)</code> cria a onda.`],
    [`Letras x palavras x linhas`, `Letras = expressivo, bom para títulos curtos. Palavras = leitura natural, bom para frases. Linhas = elegante e calmo, ideal para marcas premium e textos longos.`],
    [`Esperar as fontes`, `Se a animação começa com a fonte reserva e a web font carrega no meio, o texto "pula". <code>document.fonts.ready</code> é uma Promise que resolve quando as fontes estão prontas.`],
    [`Acessibilidade do split`, `Leitores de tela leriam "M-o-v-i..." letra por letra. Solução: <code>aria-label</code> com a frase no pai e <code>aria-hidden="true"</code> nos pedaços.`],
  ],
  try: `Crie uma 4ª variação: letras entrando em ordem aleatória (delay = Math.random() × 600ms) com scale(0) → 1.`,
},
{
  id: 'text-scramble', title: 'Text Scramble / Decode', type: 'Texto', niches: ['SaaS & IA', 'Agência'], level: 'Intermediário', free: false,
  desc: `Efeito "hacker" de decodificação: frases que se embaralham em símbolos até formar o novo texto, mais links de menu que embaralham no hover.`,
  tech: ['requestAnimationFrame', 'Promise / async loop', 'innerHTML por frame', 'steps() blink', 'scanlines CSS'],
  prompt: `Crie uma página estilo terminal com efeito de texto "scramble/decode". Fundo #070b0a com brilho radial verde sutil, texto #d7ffe9, destaque verde-neon #3dffa2, secundário #4f6b5e. Fonte JetBrains Mono (400/500/700). Scanlines sutis por cima de tudo (repeating-linear-gradient a cada 3px).

ESTRUTURA
- Navbar: marca "~/studio" em verde; links "projetos", "serviços", "sobre", "contato".
- Centro: linha "$ ./status --live" (cifrão verde), título grande (clamp 2rem–4.8rem, 700) que alterna entre frases, seguido de um cursor em bloco verde piscando (steps(1), 1s).
- Parágrafo: "Passe o mouse nos links do menu. Cada letra "decodifica" em um tempo aleatório até chegar ao texto final."

COMPORTAMENTO
- Frases em loop: "Design que converte.", "Código que impressiona.", "Motion que vende.", "Sites que trabalham por você." — espera 2.2s, embaralha para a próxima em 1.1s e repete.
- Algoritmo: para cada posição do texto, sorteie um início (0–40% da duração) e um fim (início + 30% a 60% da duração). Antes do início mostra a letra antiga; entre início e fim mostra um símbolo aleatório da lista "!#$%*+-=?@^_~/|[]{}01" em verde com opacidade .6; depois do fim mostra a letra nova. Rode com requestAnimationFrame e retorne uma Promise.
- Links do menu: no mouseenter embaralham o próprio texto em 500ms (ignore se já estiver rodando).
- Com prefers-reduced-motion, troque o texto direto, sem scramble.`,
  study: [
    [`A ideia do scramble`, `Cada caractere tem uma janela de tempo própria e aleatória. Como as janelas se sobrepõem de forma desigual, o texto parece ser "decifrado" de forma orgânica, não da esquerda para a direita.`],
    [`Animação por JavaScript`, `Não há CSS animando: a cada frame (<code>requestAnimationFrame</code>) o JS reescreve o texto. É o padrão para efeitos que mudam conteúdo, não só posição.`],
    [`Promises para coreografar`, `<code>scramble()</code> devolve uma Promise. Com <code>async/await</code> o loop fica legível: espera → embaralha → espera. A mesma técnica sequencia qualquer animação.`],
    [`Cuidado com innerHTML`, `Os símbolos vão para <code>innerHTML</code>, então a lista não pode ter <code>&lt; &gt; &amp;</code> — eles quebrariam o HTML. Para texto vindo do usuário, use textContent.`],
  ],
  try: `Troque os símbolos por katakana (ア イ ウ エ オ...) e a cor para ciano — vira um efeito estilo "Matrix".`,
},
{
  id: 'text-typewriter', title: 'Typewriter + Palavras Rotativas', type: 'Texto', niches: ['Universal'], level: 'Iniciante', free: true,
  desc: `Dois clássicos de headline dinâmica: máquina de escrever com cursor piscando e palavras que trocam deslizando sem o layout pular.`,
  tech: ['async/await timing', 'steps() blink', 'inline-grid stacking', 'transition', 'setInterval'],
  prompt: `Crie uma página com 2 headlines dinâmicas. Fundo bege #f3efe6, texto #141414, destaque laranja #ff4d00, cinza #8a857a. Fontes: Space Grotesk 700 (títulos) e Instrument Serif itálico (palavras rotativas). Títulos grandes (clamp 2.2rem–5.4rem, letter-spacing -.045em). Cada bloco tem um rótulo pequeno em uppercase cinza.

01 — TYPEWRITER: "Criamos sites para [palavra]" — a palavra em laranja é digitada letra a letra (75ms por letra), fica 1.4s, é apagada (38ms por letra), pausa 300ms e vem a próxima: "clínicas", "restaurantes", "advogados", "academias", "lojas". Cursor: barra fina preta piscando com animation steps(1) a cada .9s.

02 — PALAVRAS ROTATIVAS: "Seu negócio mais [palavra]" — palavras "visível", "lucrativo", "memorável", "desejado" em serif itálico laranja. Todas empilhadas na mesma célula de um inline-grid (grid-area 1/1) com overflow hidden, então a largura é sempre a da maior. A cada 2s a atual sai para cima (translateY(-100%) + opacidade 0) e a próxima entra de baixo (de translateY(100%) para 0), .8s cubic-bezier(.65,0,.35,1).
Nota abaixo: "A largura do bloco é sempre a da maior palavra (grid empilhado), então o texto ao redor não "pula"."

Com prefers-reduced-motion: mostre só a primeira palavra, sem animar.`,
  study: [
    [`Typewriter com async/await`, `Um loop infinito com <code>await wait(75)</code> entre letras fica muito mais legível do que setTimeouts aninhados. Apagar mais rápido do que digita (38ms vs 75ms) imita uma pessoa.`],
    [`Cursor com steps()`, `<code>animation: blink .9s steps(1) infinite</code> liga/desliga sem fade — como um cursor de verdade. Com easing suave pareceria "respirar".`],
    [`Empilhar com grid`, `Colocar todos os itens em <code>grid-area:1/1</code> sobrepõe tudo na mesma célula, que assume o tamanho do maior. Truque essencial para trocar conteúdos sem layout shift.`],
    [`Três estados`, `Classes <code>.on</code> e <code>.out</code> definem o destino; a <code>transition</code> faz o caminho. Quem sai vai para cima e quem entra vem de baixo — a direção comunica "próximo".`],
  ],
  try: `Faça cada palavra rotativa ter sua própria cor usando uma variável CSS por span.`,
},

/* ============================== BOTÕES ============================== */
{
  id: 'btn-pack', title: 'Pack de 8 Botões Animados', type: 'Botões', niches: ['Universal'], level: 'Iniciante', free: true,
  desc: `Oito micro-interações de botão prontas: shine, borda conic girando, fill slide, arrow swap, magnético, ripple, glow pulse e text roll por letra.`,
  tech: ['pseudo-elementos', '@property', 'transform-origin swap', 'pointermove', 'spawn & remove', 'attr()'],
  prompt: `Crie uma vitrine com 8 botões animados numa grade 4x2 (2 colunas no mobile) de células separadas por linhas de 1px (#232328), raio externo 20px, células #141417, página #0e0e10. Fonte Inter 600 15px; legendas em JetBrains Mono 11px (#6e6e76) com o número em laranja #ff5c35. Botões com raio 12px e padding 14px 24px.

01 "Comprar agora" — SHINE: fundo #1f1f24 com borda #2e2e35; uma faixa de luz diagonal (gradiente 110°, branco 35%) atravessa da esquerda para a direita em loop de 3s (atravessa nos primeiros 40% do tempo).
02 "Explorar planos" — BORDA GRADIENTE GIRANDO: borda 2px transparente com dois fundos (padding-box sólido #141417 e border-box conic-gradient laranja→amarelo→verde→azul→roxo→laranja); o ângulo gira via @property --a, 3s linear infinito.
03 "Ver portfólio" — FILL SLIDE: botão vazado com borda branca; no hover um fundo branco entra pela esquerda (scaleX 0→1, origem left) e o texto fica escuro; ao sair, o fundo sai pela direita (origem right). .5s.
04 "Fale conosco" — ARROW SWAP: pill laranja com um círculo branco à direita contendo uma seta; no hover a seta sai pela direita e outra entra pela esquerda (.45s).
05 "Botão magnético" — pill branca; enquanto o mouse está na célula, o botão é puxado na direção do cursor (35% da distância ao centro) e o texto mais 15%; ao sair, volta com mola (cubic-bezier(.34,1.56,.64,1), .6s).
06 "Clique aqui" — RIPPLE: botão azul #3da5ff; no clique nasce um círculo branco 70% na posição do clique que escala de 0 a 18 e some em .7s, e é removido no animationend.
07 "Garantir vaga" — GLOW PULSE: botão verde #3dffa2 com um anel de box-shadow expandindo até 16px e sumindo em loop de 1.8s.
08 "Começar agora" — TEXT ROLL: dividido por letra (JS); cada letra tem uma cópia laranja logo abaixo (::after com content: attr(data-c)); no hover todas sobem 100% revelando a cópia, com delay de 25ms por letra.

Easing geral: cubic-bezier(.16,1,.3,1).`,
  study: [
    [`Pseudo-elementos fazem quase tudo`, `<code>::before</code> e <code>::after</code> são camadas extras grátis: brilho (01), preenchimento (03), anéis. Com <code>overflow:hidden</code> no botão, nada vaza.`],
    [`Trocar o transform-origin`, `No fill slide o fundo cresce a partir da esquerda e encolhe para a direita: <code>transform-origin:right</code> no estado normal e <code>left</code> no hover. O "sentido" muda conforme a direção.`],
    [`Botão magnético`, `Distância do cursor ao centro × fator (0.35). Durante o movimento a transição é curta e linear (segue o mouse); ao sair, longa e com overshoot (mola). Duas transições para dois momentos.`],
    [`Criar e destruir elementos`, `O ripple cria um <code>span</code> no clique e se remove no <code>animationend</code>. Padrão útil para partículas, confetes e feedback de toque.`],
    [`attr() no content`, `<code>content: attr(data-c)</code> copia o valor de um atributo para o pseudo-elemento — gera a "cópia" da letra sem duplicar o HTML.`],
  ],
  try: `Combine 02 + 05: um botão magnético com borda conic girando. Depois crie um 09: botão que "explode" em 6 partículas no clique.`,
},

/* ============================== CARDS ============================== */
{
  id: 'card-tilt-3d', title: 'Card 3D Holográfico', type: 'Cards', niches: ['E-commerce', 'Universal'], level: 'Avançado', free: false,
  desc: `Cartão premium que inclina em 3D seguindo o mouse, com holograma arco-íris, brilho (glare), camadas em profundidade e sombra reativa.`,
  tech: ['perspective', 'preserve-3d', 'translateZ', 'lerp', 'mix-blend-mode', 'variáveis CSS via JS'],
  prompt: `Crie um cartão de membro premium com efeito tilt 3D, centralizado numa página com fundo radial #1a1730 → #07070c. Fontes Inter e Space Mono.

CARTÃO
- Largura min(400px, 84vw), proporção 1.586 (cartão de crédito), raio 20px, fundo em gradiente escuro (#1b1b24 → #0d0d12 → #191926), sombra profunda e borda interna branca 8%.
- Camadas, cada uma com translateZ para profundidade: "ARSENAL" (Space Mono 700, letter-spacing .24em, Z 50px) no topo esquerdo; chip dourado 50x38 com gradiente (#e9c46a → #b88a2e → #f1d384) e linhas internas (Z 35px); número "5021 •••• •••• 2026" (Space Mono, Z 40px); "SEU NOME AQUI" (Inter 12px cinza, Z 30px); selo "BLACK" no canto inferior direito (Z 45px).
- Camada holográfica: gradiente 115° (transparente → rosa → ciano → amarelo → transparente) com background-size 250% e mix-blend-mode color-dodge, opacidade .55; a posição do fundo acompanha o mouse.
- Glare: radial-gradient branco 35% centrado na posição do mouse, mix-blend overlay.
- Sombra elíptica desfocada abaixo do cartão, que se move no sentido contrário à inclinação.
- Texto abaixo: "Passe o mouse no cartão" + "Tilt 3D com lerp, glare e holograma reagindo à posição do cursor".

COMPORTAMENTO
- Contêiner com perspective 1000px; o card usa transform-style: preserve-3d e transform: rotateX(var(--rx)) rotateY(var(--ry)).
- No pointermove: calcule a posição relativa (-0.5 a 0.5) e defina o alvo. Inclinação máxima 22°.
- A cada frame (requestAnimationFrame) aproxime o valor atual do alvo em 10% (lerp) e atualize --rx, --ry, --mx e --my.
- Sem mouse: o cartão flutua sozinho com seno/cosseno lentos (~30% da inclinação máxima). Ao sair com o mouse, volta para essa flutuação.`,
  study: [
    [`Perspectiva e preserve-3d`, `<code>perspective</code> no pai define a "distância da câmera". <code>transform-style: preserve-3d</code> no card deixa os filhos com <code>translateZ</code> realmente na frente — é isso que cria o parallax interno.`],
    [`Lerp: o segredo da suavidade`, `<code>atual += (alvo - atual) * 0.1</code> a cada frame. O valor persegue o alvo desacelerando — movimento com "peso", sem biblioteca de física.`],
    [`Variáveis CSS como ponte`, `O JS só escreve números em <code>--rx</code>, <code>--mx</code>... e o CSS decide como usá-los (rotação, posição do gradiente, glare). Separar cálculo de aparência deixa tudo fácil de ajustar.`],
    [`Holograma com blend mode`, `<code>mix-blend-mode: color-dodge</code> "acende" as cores sobre o fundo escuro. Movendo o <code>background-position</code> junto com a inclinação, o arco-íris parece refletir a luz.`],
  ],
  try: `Transforme em card de produto de e-commerce: imagem (gradiente), nome e preço, e um botão com translateZ(60px).`,
},
{
  id: 'card-spotlight', title: 'Spotlight Cards', type: 'Cards', niches: ['SaaS & IA', 'Agência'], level: 'Intermediário', free: false,
  desc: `Grade de features com luz que segue o mouse e "vaza" pelas bordas de um card para o outro. Inclui demo automática para vitrine.`,
  tech: ['mask-composite', 'radial-gradient dinâmico', 'getBoundingClientRect', 'pointermove delegado', 'lissajous idle'],
  prompt: `Crie uma seção de recursos (features) para SaaS com efeito "spotlight" nos cards. Fundo #08090c, cards #0f1116, texto #eef0f6, secundário #878da0, cor da luz roxa rgb(124,92,255). Fonte Inter Tight.

ESTRUTURA
- Cabeçalho centralizado: eyebrow "RECURSOS" roxo, H2 "Tudo que você precisa / para escalar" (clamp 2rem–3.4rem, 600) e o texto "Mova o mouse sobre a grade — a luz atravessa as bordas entre os cards."
- Grade 3x2 (2 colunas em tablet, 1 no mobile), gap 14px, máx. 1100px. Cards com raio 18px, padding 28px, ícone SVG num quadrado de 44px roxo 12%, título 18px e texto 14.5px.
- Cards: "Automação inteligente — Fluxos que rodam sozinhos e aprendem com cada execução.", "Analytics em tempo real — Painéis vivos com as métricas que importam para o seu time.", "Integrações nativas — Conecte +200 ferramentas em poucos cliques, sem código.", "Segurança bancária — Criptografia ponta a ponta, SSO e conformidade com a LGPD.", "Colaboração em equipe — Permissões, comentários e histórico de versões em tudo.", "Suporte 24/7 — Gente de verdade respondendo em minutos, em português."

EFEITO
- Borda base de 1px branca 7% feita com a técnica de máscara (padding 1px + mask: linear-gradient content-box, linear-gradient; mask-composite: exclude).
- Borda acesa: mesmo anel de 1px com radial-gradient(260px circle at var(--x) var(--y), roxo 100% → roxo 20% em 40% → transparente em 70%).
- Luz interna: radial-gradient(420px circle) roxo 10% na mesma posição.
- Um único pointermove na grade calcula, para CADA card, a posição do mouse relativa a ele (clientX - rect.left) e grava em --x/--y. Assim a luz atravessa de um card para o vizinho.
- As luzes aparecem com opacity .4s quando a grade está "acesa".
- Demo automática: sem mouse por 1,5s, um cursor virtual percorre a grade em curva de Lissajous (senos com períodos diferentes em X e Y).`,
  study: [
    [`Borda só com máscara`, `Um pseudo-elemento com <code>padding:1px</code> e duas máscaras (<code>content-box</code> e a caixa inteira) com <code>mask-composite: exclude</code>: sobra só o anel de 1px. Qualquer fundo nesse anel vira "borda" — inclusive gradientes que se mexem.`],
    [`Coordenadas relativas por card`, `Se cada card usasse só o próprio hover, a luz sumiria entre eles. Calculando a posição do mouse em relação a todos os cards ao mesmo tempo, o brilho continua no vizinho — parece uma luz física sobre a grade.`],
    [`Demo automática (idle)`, `Vitrines e thumbnails não têm mouse. Um "cursor fantasma" com <code>Math.sin</code> em X e Y com velocidades diferentes desenha uma curva de Lissajous que passa por todos os cards.`],
  ],
  try: `Troque a cor única da luz por um conic-gradient girando (com @property) — a borda acesa vira arco-íris.`,
},
{
  id: 'pricing-toggle', title: 'Pricing com Toggle Animado', type: 'Cards', niches: ['SaaS & IA', 'Infoproduto'], level: 'Intermediário', free: false,
  desc: `Tabela de preços com toggle Mensal/Anual deslizante, números que "rolam" até o novo valor, plano destaque com borda girando e selo brilhante.`,
  tech: ['number tween rAF', 'toggle thumb translateX', '@property conic border', 'aria-pressed', 'stagger entrance'],
  prompt: `Crie uma seção de preços clara. Fundo #f7f7fb, tinta #0f1020, secundário #6b6f85, linhas #e4e5ef, índigo #4f46e5 e roxo #a855f7. Fonte Plus Jakarta Sans (400–800).

ESTRUTURA
- Cabeçalho: "Planos que crescem / com você" (800, clamp 2rem–3.4rem) e "Comece grátis por 14 dias. Cancele quando quiser."
- Toggle pill branco com 2 botões: "Mensal" e "Anual" (com selo verde "-20%"). Um "thumb" escuro desliza por baixo do botão ativo (translateX 100%, .5s cubic-bezier(.16,1,.3,1)); o texto ativo fica branco. Use aria-pressed.
- 3 cards (raio 22px, padding 30px):
  Starter — "Para quem está começando a vender online." — R$ 49 (anual 39) — 1 site com domínio próprio; Até 5 mil visitas/mês; Formulários e WhatsApp; Suporte por e-mail — botão "Começar teste".
  Pro (DESTAQUE: fundo #0f1020, texto branco, scale 1.04) — selo "Mais popular" — "Para negócios que querem crescer rápido." — R$ 129 (anual 103) — 5 sites e landing pages; Visitas ilimitadas; Automação de leads + CRM; Analytics avançado; Suporte prioritário — botão em gradiente "Assinar o Pro".
  Business — "Para times e agências com vários clientes." — R$ 299 (anual 239) — Sites ilimitados; Multiusuário com permissões; White-label; Gerente de conta dedicado — botão "Falar com vendas".
- Preço: "R$" pequeno + número de 52px 800 com tabular-nums + "/mês". Abaixo, "cobrado anualmente", que só aparece no modo anual (fade).
- Itens com check: círculo índigo de 18px com ícone de check branco (SVG em data URI).

ANIMAÇÕES
- Cards entram de baixo (30px) com stagger de 120ms.
- Ao trocar o período, cada preço faz um tween numérico do valor atual até o novo em 700ms (easeOutCubic) via requestAnimationFrame (cancele o anterior se clicarem rápido).
- Card Pro: borda de 2px com conic-gradient (índigo → roxo → ciano → índigo) girando via @property em 5s linear infinito, sombra índigo.
- Selo "Mais popular": gradiente índigo→roxo com uma faixa de brilho passando em loop de 2.8s.`,
  study: [
    [`Tween de números`, `Interpolar <code>de + (para - de) * easing(p)</code> a cada frame e arredondar. <code>font-variant-numeric: tabular-nums</code> deixa todos os dígitos com a mesma largura — o número não "treme" enquanto conta.`],
    [`Toggle com thumb`, `Um pseudo-elemento com 50% de largura atrás dos botões. Trocar a classe move o thumb com <code>translateX(100%)</code>; os botões ficam por cima e só mudam de cor.`],
    [`Hierarquia pelo movimento`, `Só o plano que você quer vender se move (borda girando, selo brilhando). Movimento atrai o olho — use-o para direcionar a decisão.`],
    [`Estado acessível`, `<code>aria-pressed</code> nos botões do toggle informa ao leitor de tela qual período está ativo.`],
  ],
  try: `Adicione um terceiro período "Vitalício": o thumb passa a ter 33% de largura e se move para 0%, 100% e 200%.`,
},

/* ============================== BACKGROUNDS ============================== */
{
  id: 'bg-mesh-grain', title: 'Mesh Gradient + Grain', type: 'Backgrounds', niches: ['Universal', 'Agência'], level: 'Intermediário', free: false,
  desc: `Fundo de gradiente "mesh" 100% CSS com 4 luzes passeando pela tela e textura de grão de filme animada por cima.`,
  tech: ['@property', 'radial-gradient', 'feTurbulence (SVG noise)', 'steps()', 'mix-blend-mode overlay'],
  prompt: `Crie um fundo animado de "mesh gradient" com textura de grão, tela cheia, com um conteúdo central de exemplo.

FUNDO
- Base #0d0a1a. 4 radial-gradients sobrepostos nas cores #ff7a59 (até 50%), #7b5cff (até 55%), #2dd4bf (até 50%) e #ffb86b (até 45%), cada um posicionado por variáveis --x1/--y1 ... --x4/--y4.
- Registre as 8 variáveis com @property (syntax '<percentage>') para poderem ser animadas, com posições iniciais 15% 20%, 85% 15%, 75% 85% e 20% 80%.
- Animação de 18s ease-in-out infinite alternate movendo as 4 luzes por 3 keyframes (33%, 66%, 100%) para posições bem diferentes.
- Grão: camada fixa (inset -50%) com um SVG em data URI usando feTurbulence (fractalNoise, baseFrequency .85, 3 oitavas, stitchTiles), opacidade .22, mix-blend-mode overlay, "tremendo" com translates aleatórios em animation 1s steps(6) infinita.

CONTEÚDO
- H1 "Gradientes vivos" ("vivos" em itálico) em Instrument Serif enorme (clamp 3.2rem–7.5rem), texto #fff8f0.
- Parágrafo: "Mesh gradient 100% CSS: quatro luzes radiais passeando pela tela, com textura de grão de filme por cima."
- 4 swatches em pill de vidro (branco 12% + blur) mostrando cada cor com bolinha e o hex em JetBrains Mono.
Com prefers-reduced-motion, pare as duas animações.`,
  study: [
    [`Por que @property`, `Variáveis CSS comuns não interpolam — o navegador não sabe que "15%" é uma porcentagem. Registrando com <code>@property</code> e <code>syntax: '&lt;percentage&gt;'</code>, dá para animar posição de gradientes, ângulos e cores.`],
    [`Mesh = vários radiais`, `Um "mesh gradient" de design é simulado com radiais grandes e transparentes sobrepostos. Mais luzes = mais orgânico; 3 a 5 costumam bastar.`],
    [`Grão de filme`, `feTurbulence gera ruído procedural direto no SVG — zero imagens. Com <code>mix-blend-mode: overlay</code> ele texturiza sem sujar as cores. <code>steps(6)</code> faz a textura pular de posição, como película.`],
    [`Performance`, `Gradientes animados repintam a tela toda. Use em hero/fundos, não em listas longas, e pause com prefers-reduced-motion.`],
  ],
  try: `Crie uma paleta para clínica (pêssego, rosé, creme, sálvia) e reduza a opacidade do grão para .12.`,
},
{
  id: 'bg-particles', title: 'Rede de Partículas', type: 'Backgrounds', niches: ['SaaS & IA'], level: 'Avançado', free: false,
  desc: `Canvas com partículas que se conectam por linhas conforme a distância e fogem do cursor — clássico de tecnologia, dados e IA.`,
  tech: ['Canvas 2D', 'requestAnimationFrame', 'devicePixelRatio', 'distância euclidiana', 'O(n²)'],
  prompt: `Crie um fundo interativo de rede de partículas em <canvas> tela cheia, com conteúdo centralizado por cima.

VISUAL
- Fundo radial #13204a (embaixo) → #050816. Partículas: pontos de raio 1.7px em rgba(190,215,255,.9). Linhas entre partículas em rgba(138,180,255, alpha), onde alpha = (1 - distância/130) × .45.
- Conteúdo (Inter Tight): eyebrow "PLATAFORMA DE DADOS" azul, H1 "Conectando ideias" (clamp 2.6rem–5.6rem, 700), texto "Mova o mouse: as partículas fogem do cursor e se ligam a ele." e botão pill branco "Conhecer a plataforma". O contêiner do texto não deve bloquear o mouse (pointer-events none nele, auto nos filhos).

COMPORTAMENTO
- Quantidade = min(140, área / 9000). Velocidade aleatória entre -0.25 e 0.25 px/frame; rebatem nas bordas.
- Raio de influência do mouse: 170px. Partículas dentro dele são empurradas para longe (1.4px por frame na direção oposta) e recebem uma linha até o cursor (alpha proporcional à proximidade, até 210px).
- Canvas nítido em telas retina: tamanho interno = tamanho CSS × devicePixelRatio (limite 2) e ctx.setTransform(dpr, 0, 0, dpr, 0, 0).
- Recalcula tudo no resize. Com prefers-reduced-motion, desenha um frame estático.`,
  study: [
    [`Canvas x DOM`, `140 partículas + milhares de linhas como elementos HTML travariam a página. No canvas você desenha pixels direto: ideal para muitos objetos simples.`],
    [`Loop de animação`, `Cada frame: limpa a tela, atualiza posições, desenha. <code>requestAnimationFrame</code> sincroniza com a taxa da tela e pausa sozinho em abas ocultas.`],
    [`Retina sem borrão`, `O canvas tem tamanho CSS e tamanho interno. Multiplicando o interno pelo <code>devicePixelRatio</code> e escalando o contexto, o desenho fica nítido em telas 2x.`],
    [`Custo O(n²)`, `Comparar cada partícula com todas as outras cresce ao quadrado: 140 → ~10 mil pares por frame (ok). Para milhares, use uma grade espacial e compare só vizinhos.`],
  ],
  try: `Faça as partículas serem atraídas pelo mouse em vez de repelidas e mude a cor das linhas conforme a velocidade.`,
},
{
  id: 'bg-shader', title: 'Shader WebGL Líquido', type: 'Backgrounds', niches: ['Agência', 'SaaS & IA'], level: 'Avançado', free: false,
  desc: `Fundo em fragment shader (WebGL puro, sem bibliotecas) com ondas líquidas violeta, laranja e ciano que reagem ao mouse com inércia.`,
  tech: ['WebGL', 'GLSL fragment shader', 'domain warping', 'uniforms', 'lerp do mouse'],
  prompt: `Crie uma hero com fundo animado em WebGL puro (sem bibliotecas), canvas tela cheia.

SHADER
- Vertex: um único triângulo gigante cobrindo a tela (vértices -1,-1 / 3,-1 / -1,3).
- Fragment com uniforms r (resolução), t (tempo em segundos) e m (mouse de -1 a 1):
  uv = (gl_FragCoord.xy * 2 - r) / min(r.x, r.y); uv += m * .3;
  loop i de 1 a 6: uv.x += .5/i * sin(i*1.7*uv.y + t*.35 + i); uv.y += .5/i * cos(i*1.3*uv.x + t*.25);
  f = .5 + .5*sin(uv.x*1.2 + uv.y*.8); g = .5 + .5*cos(uv.y*1.4 - t*.15);
  cor = mix(vec3(.04,.03,.12), vec3(.42,.2,.95), f); depois mix com laranja vec3(1,.42,.28) por smoothstep(.55, 1, g*f); depois mix com ciano vec3(.15,.85,.95) por smoothstep(.75, 1, 1-f) * .6; vinheta multiplicando por 1 - .35 × distância ao centro.
- DPR limitado a 1.5 (performance). Mouse suavizado com lerp de 4% por frame.
- Fallback sem WebGL: gradiente CSS 135° #0a0820 → #6b33f2 → #ff6b47.
- prefers-reduced-motion: renderize um único frame (t = 4).

CONTEÚDO (sobre o canvas, alinhado embaixo)
- H1 "FLUXO / CRIATIVO" em Syne 800 uppercase gigante (clamp 3rem–9.5rem, line-height .86) com mix-blend-mode overlay.
- Linha com o parágrafo "Fragment shader em WebGL puro: cada pixel calcula sua cor a cada frame. Mova o mouse para deformar o fluxo." e um botão pill branco "Ver projetos".`,
  study: [
    [`O que é um fragment shader`, `Um programa que roda na GPU uma vez para cada pixel, todo frame, em paralelo. Você não desenha formas: responde "qual a cor deste pixel?" com matemática.`],
    [`Domain warping`, `Em vez de pintar direto pelas coordenadas, você as distorce várias vezes com seno/cosseno em escalas crescentes (o loop). Resultado: padrões líquidos e orgânicos com pouquíssimo código.`],
    [`Uniforms`, `São as "entradas" do shader enviadas pelo JS a cada frame: tempo, resolução, mouse. Mudar o tempo é o que anima.`],
    [`Performance`, `O custo é por pixel: limitar o DPR a 1.5 corta muitos pixels em telas retina com diferença visual mínima num fundo fluido.`],
  ],
  try: `Troque as cores do mix pela paleta de uma marca real e aumente o loop para 9 iterações — veja o padrão ficar mais detalhado (e mais pesado).`,
},

/* ============================== SCROLL ============================== */
{
  id: 'scroll-reveal', title: 'Scroll Reveal (6 efeitos)', type: 'Scroll', niches: ['Universal'], level: 'Iniciante', free: true,
  desc: `Sistema de revelação ao rolar com IntersectionObserver: fade-up, blur, clip, scale, slide e flip 3D — com stagger automático e fallback sem JS.`,
  tech: ['IntersectionObserver', 'data-attributes', 'transition-delay calc', 'progressive enhancement', 'clip-path inset'],
  prompt: `Crie uma página de demonstração de "scroll reveal" com 6 efeitos. Fundo #fafaf7, tinta #111, cinza #77756f, linhas #e7e5df, azul #2f6bff. Fontes Inter e JetBrains Mono.

ESTRUTURA
- Intro em tela cheia: H1 "Role para revelar", texto "6 efeitos de entrada com IntersectionObserver + stagger automático." e uma seta "↓" quicando (translateY 10px, 1.6s).
- 6 seções (máx. 1100px, padding 12vh). Cada uma com um rótulo em mono azul mostrando o atributo (ex.: data-reveal="fade-up"), um H2 e 3 cards brancos (raio 18px, número grande azul "01/02/03" + texto curto explicando o efeito):
  fade-up — "Fade up — o clássico" (sobe 40px)
  blur — "Blur in — sensação premium" (blur 14px + scale 1.04)
  clip — "Clip reveal — cortina de baixo pra cima" (clip-path inset(100% 0 0 0) → inset(0))
  scale — "Scale in — chega crescendo" (scale .82)
  left — "Slide left — entra pela lateral" (translateX -60px)
  flip — "Flip 3D — dobra para a frente" (perspective(800px) rotateX(-40deg) translateY(30px), origem no topo)
- Rodapé: "Fim — role pra cima e recarregue para ver de novo."

SISTEMA
- Transições de .9s cubic-bezier(.16,1,.3,1) em opacity, transform, filter e clip-path, com transition-delay = índice entre irmãos × 90ms (o JS calcula o índice e grava em --i).
- O estado escondido só vale com a classe .js no <html> (adicionada por um script no <head>) e enquanto o elemento não tiver .in. Sem JS, tudo aparece.
- IntersectionObserver com threshold .2 e rootMargin "0px 0px -8% 0px": adiciona .in e para de observar (anima uma vez).
- prefers-reduced-motion: sem transições.`,
  study: [
    [`IntersectionObserver`, `Avisa quando um elemento entra/sai da tela sem escutar o scroll a cada pixel. Muito mais leve que <code>getBoundingClientRect</code> num listener de scroll.`],
    [`O estado final é o padrão`, `O CSS normal é o elemento visível. O estado "escondido" só existe com <code>.js</code> e sem <code>.in</code>. Se o JavaScript falhar, o conteúdo continua lá — progressive enhancement.`],
    [`Stagger automático`, `Em vez de escrever um delay em cada card, o JS conta a posição entre irmãos e grava <code>--i</code>; o CSS faz <code>calc(var(--i) * 90ms)</code>.`],
    [`Qual efeito usar?`, `fade-up: padrão para tudo. blur: títulos premium. clip: imagens. scale: ícones e números. left: timelines. flip: depoimentos. Escolha 1 ou 2 por site — consistência vale mais que variedade.`],
  ],
  try: `Crie um atributo data-reveal-repeat que esconde o elemento de novo ao sair da tela (sem unobserve nesse caso).`,
},
{
  id: 'scroll-horizontal', title: 'Galeria Scroll Horizontal', type: 'Scroll', niches: ['Agência', 'Imobiliária'], level: 'Avançado', free: false,
  desc: `Seção "pinada": o scroll vertical move uma galeria na horizontal, com parallax dentro de cada painel e barra de progresso.`,
  tech: ['position: sticky', 'progresso de scroll', 'rAF throttle', 'translate3d', 'parallax interno'],
  prompt: `Crie uma galeria de portfólio com scroll horizontal "pinado" (sem bibliotecas). Fundo #0e0e0e, texto #f3efe7, cinza #8c877d, laranja #ff5b2e. Fontes Syne (800/600) e Inter.

ESTRUTURA
- Intro (70vh): eyebrow "PORTFÓLIO" laranja, H1 "PROJETOS / SELECIONADOS" (Syne 800 uppercase, clamp 1.6rem–8.5rem com 6.4vw, para "SELECIONADOS" caber na largura) e "Role para baixo — a galeria anda para o lado ↓".
- Seção alta com um contêiner sticky (top 0, 100vh, overflow hidden). Dentro, um trilho flex com 6 painéis (largura clamp(280px, 56vw, 820px), altura 68vh, raio 24px, gap 4vw).
- Cada painel tem uma "arte" de fundo só com gradientes (sem imagens) com scale(1.25), número grande "01..06" em Syne e, à direita, título + legenda: Osteria Nonna (Restaurante · Site + Cardápio), Nexa IA (SaaS · Landing page), Iron Box (Academia · Site institucional), Lumière (Estética · Agendamento online), Albuquerque (Advocacia · Site + Blog), Vértice (Imobiliária · Catálogo).
- Barra de progresso de 2px abaixo do trilho (laranja, scaleX de 0 a 1).
- Final (70vh): "Vamos criar o próximo?".

COMPORTAMENTO
- Altura da seção = (largura do trilho - largura da janela) + altura da janela, recalculada no resize. Assim 1px de scroll = 1px de deslocamento.
- progresso = -rect.top / (altura da seção - innerHeight), limitado entre 0 e 1. Trilho: translate3d(-progresso × distância, 0, 0).
- Parallax: a arte de cada painel recebe translateX(offset × -12%), onde offset = distância do centro do painel ao centro da tela / largura da tela.
- Listener de scroll passivo com throttle por requestAnimationFrame (no máximo 1 atualização por frame).
- prefers-reduced-motion: painéis empilhados na vertical, sem sticky.`,
  study: [
    [`Sticky + seção alta`, `A seção tem a altura do "percurso". Enquanto você rola por ela, o filho <code>position:sticky</code> fica preso na tela — e o scroll vertical vira um número de progresso que você usa como quiser.`],
    [`Progresso de 0 a 1`, `Normalizar o scroll em 0→1 é a base de qualquer animação "scrubbed": multiplique pelo deslocamento, pela rotação, pela opacidade...`],
    [`Throttle com rAF`, `O evento de scroll pode disparar várias vezes por frame. Uma flag <code>ticking</code> garante um único cálculo por frame.`],
    [`Parallax dentro do painel`, `A arte se move menos que o painel (e no sentido oposto). Diferença de velocidade entre camadas é a essência do parallax.`],
  ],
  try: `Troque os painéis por cards de imóveis (foto, preço, bairro) e adicione snap: ao parar de rolar, centralize o painel mais próximo.`,
},
{
  id: 'scroll-driven-css', title: 'Scroll-Driven Animations (CSS puro)', type: 'Scroll', niches: ['Universal'], level: 'Avançado', free: false,
  desc: `O futuro do scroll: barra de progresso, hero que encolhe, cards, imagem com parallax e texto gigante deslizando — tudo com animation-timeline, zero JavaScript.`,
  tech: ['animation-timeline: scroll()', 'animation-timeline: view()', 'animation-range', '@supports', 'sticky hero'],
  prompt: `Crie uma página que demonstra scroll-driven animations 100% CSS (sem nenhum JavaScript). Fundo #f2f0eb, tinta #121212, cinza #7d7a72, laranja #ff3d00. Fontes Bricolage Grotesque (400/700/800) e JetBrains Mono.

ESTRUTURA
- Barra de progresso fixa no topo (4px, laranja).
- Hero sticky de tela cheia: rótulo mono "0 linhas de JavaScript", H1 "Role. / Tudo é CSS." (800, clamp 3.4rem–10rem) e o texto "animation-timeline: scroll() e view()".
- <main> passando por cima do hero (fundo bege, raio 32px no topo, sombra), com:
  1. Seção "Cards que montam conforme você rola" com 3 cards brancos (01, 02, 03) em 3 colunas (1 coluna abaixo de 760px).
  2. Seção "Imagem que abre e desliza" com um bloco de 70vh (gradientes laranja) servindo de imagem.
  3. Texto gigante "Motion design ✦ Motion design ✦" numa única linha (clamp 4rem–14rem).
  4. "Fim. Role pra cima — tudo rebobina."

ANIMAÇÕES (tudo dentro de @supports (animation-timeline: view()))
- Barra: scaleX 0→1 com animation-timeline: scroll(root).
- Hero (H1 e textos): scale .7 + opacidade 0 + blur(6px) com timeline scroll(root) e animation-range 0 90vh.
- Cards: de opacity 0, translateY(80px), scale(.92) até o normal com timeline view() e range "entry 0% cover 35%".
- Imagem: o contêiner abre de clip-path inset(0 18% round 28px) para inset(0 round 28px) (range entry 0% cover 50%) e o fundo interno faz parallax de translateY(-12%) a 12% com view().
- Texto gigante: translateX(30%) → translateX(-60%) com view().
- Todas com "animation: <nome> linear both".
- @supports not: mostre um aviso fixo "Seu navegador ainda não suporta scroll-driven animations (use Chrome/Edge 115+ ou Safari 26+)". prefers-reduced-motion: animation none.`,
  study: [
    [`scroll() x view()`, `<code>scroll()</code> liga a animação ao progresso de rolagem de um contêiner (a página). <code>view()</code> liga ao progresso do próprio elemento atravessando a tela — perfeito para reveals e parallax.`],
    [`animation-range`, `Define em que trecho a animação acontece. <code>entry 0% cover 35%</code> = começa quando o elemento entra e termina quando ele percorreu 35% do caminho. É o start/end do GSAP ScrollTrigger, nativo.`],
    [`Por que linear`, `Numa animação ligada ao scroll, quem dita o ritmo é o dedo do usuário. Linear mantém a proporção 1:1; se quiser easing, coloque-o nos keyframes.`],
    [`Melhoria progressiva`, `Tudo dentro de <code>@supports</code>. Navegador sem suporte mostra a página normal. Nunca esconda conteúdo dependendo de uma feature nova.`],
  ],
  try: `Crie uma linha do tempo vertical cujo traço central se desenha (scaleY) conforme você rola, usando view() no contêiner da timeline.`,
},

/* ============================== COMPONENTES ============================== */
{
  id: 'marquee-logos', title: 'Marquee de Logos Infinito', type: 'Componentes', niches: ['Universal'], level: 'Iniciante', free: true,
  desc: `Duas faixas de logos em direções opostas com fade nas bordas, pausa no hover e loop perfeito sem emenda.`,
  tech: ['mask-image', 'translateX(-50%) loop', 'cloneNode', 'animation-play-state', 'aria-hidden'],
  prompt: `Crie uma seção "logos de clientes" com duas faixas de marquee infinito. Fundo #0f0f10, logos em cinza #6d6d74 (hover: #f4f4f5 e scale 1.06).

- Título centralizado (13px, uppercase, letter-spacing .2em): "+500 empresas confiam no nosso trabalho" ("+500 empresas" em branco).
- Faixa 1 (38s, para a esquerda): Northwind (círculo), Lumen (triângulo), Vértice (dois quadrados), Órbita (anel), Kaizen (forma de L), Polar (estrela).
- Faixa 2 (46s, direção reversa): Atlas (losango), Nimbus (dois círculos), Aurora (V invertido), Solaris (círculo cheio), Bloco (retângulos), Cruzeiro (cruz).
- Cada logo = ícone SVG simples de 28px + nome em 26px, variando as fontes: Inter 800 (tracking apertado), Playfair Display itálico 600, Space Grotesk 700 uppercase e Syne 800.
- Faixas com mask-image linear-gradient horizontal (transparente → preto 12% → preto 88% → transparente) para fade nas bordas.

TÉCNICA
- Trilho flex com width max-content animado de translateX(0) a translateX(-50%), linear infinito.
- JS: repete os itens até o trilho cobrir a largura da tela (no máximo 6 vezes) e depois duplica tudo; as cópias recebem aria-hidden="true".
- Espaçamento com margin-right em cada item (não use gap — com gap a metade do trilho fica desalinhada).
- Hover na faixa pausa a animação (animation-play-state: paused). prefers-reduced-motion: sem animação.`,
  study: [
    [`Loop perfeito com -50%`, `Duplicando o conteúdo, a primeira metade do trilho é idêntica à segunda. Animando até -50%, o último frame é igual ao primeiro: o salto de volta é invisível.`],
    [`margin x gap`, `Com <code>gap</code> existem N-1 espaços — a metade do trilho fica meio espaço menor e o loop "engasga". Com <code>margin-right</code> em todos os itens, as duas metades ficam exatamente iguais.`],
    [`Fade nas bordas`, `<code>mask-image</code> com gradiente horizontal deixa as extremidades transparentes: elegante e esconde o momento em que os logos entram e saem.`],
    [`Acessibilidade`, `As cópias são decorativas: <code>aria-hidden="true"</code> evita que o leitor de tela leia cada marca duas vezes. Pausar no hover ajuda quem quer ler (WCAG 2.2.2).`],
  ],
  try: `Faça a velocidade aumentar enquanto o usuário rola a página (altere a playbackRate via element.getAnimations() usando o delta do scroll).`,
},
{
  id: 'testimonials-wall', title: 'Mural de Depoimentos', type: 'Componentes', niches: ['Universal'], level: 'Iniciante', free: false,
  desc: `Colunas de depoimentos rolando na vertical em velocidades e sentidos diferentes, com fade em cima e embaixo e pausa no hover.`,
  tech: ['marquee vertical', 'mask-image', 'animation-direction reverse', 'cloneNode', 'colunas responsivas'],
  prompt: `Crie um mural de depoimentos com 3 colunas rolando na vertical. Fundo #f6f5f1, cards brancos com borda #e8e6df, tinta #1a1a1a, cinza #6b6b6b, estrelas #f5a524. Fontes Inter e Instrument Serif.

- Cabeçalho: "Quem contratou, recomenda" (Instrument Serif, clamp 2.4rem–4.2rem, "recomenda" em itálico #c2410c) e "★ 4,9/5 de média em 380 avaliações".
- Mural de 620px de altura, máx. 1100px, 3 colunas com gap 16px, overflow hidden e mask-image vertical (transparente → preto 15% → preto 85% → transparente).
- Cada coluna anima translateY(0) → translateY(-50%) linear infinito: coluna 1 = 38s, coluna 2 = 46s em sentido reverso, coluna 3 = 42s. Hover no mural pausa tudo.
- Cards (raio 18px, padding 22px): estrelas ★★★★★, texto 14.5px, avatar circular de 38px com iniciais sobre cor sólida, nome em negrito e negócio em cinza.
- 9 depoimentos de negócios brasileiros: Dra. Camila Martins (Clínica de estética), Rafael Ferreira (Osteria Nonna), André Lima (Advogado tributarista), Juliana Souza (Fundadora, Nexa), Thiago Barros (Iron Box), Patrícia Moura (Loja de moda), Lucas Carvalho (Infoprodutor), Dr. Bruno Rocha (Odontologia), Marina Alves (Imobiliária Vértice) — textos curtos sobre os resultados do site novo.
- JS: repete os cards até a coluna ficar mais alta que o mural (máx. 4x) e duplica tudo, com aria-hidden nas cópias.
- 2 colunas abaixo de 900px, 1 abaixo de 560px. prefers-reduced-motion: sem animação e mural com altura automática.`,
  study: [
    [`Marquee vertical`, `Mesmo princípio do marquee de logos, no eixo Y: conteúdo duplicado + <code>translateY(-50%)</code>.`],
    [`Profundidade com velocidades`, `Durações diferentes (38s, 46s, 42s) e uma coluna em sentido contrário evitam o efeito "esteira" e criam sensação de volume.`],
    [`Prova social viva`, `Movimento lento chama atenção sem exigir leitura. Pausar no hover deixa quem quer ler fazer isso com calma.`],
  ],
  try: `Inclua um card de vídeo (thumbnail com play) a cada 4 depoimentos e faça o card crescer levemente no hover.`,
},
{
  id: 'faq-accordion', title: 'FAQ Accordion Suave', type: 'Componentes', niches: ['Universal'], level: 'Iniciante', free: true,
  desc: `Accordion acessível que anima altura automática com o truque do grid 0fr→1fr, ícone + que vira − e apenas um item aberto por vez.`,
  tech: ['grid-template-rows 0fr→1fr', 'aria-expanded', 'inert', 'ícone com pseudo-elementos', 'single-open'],
  prompt: `Crie uma seção de FAQ com accordion animado. Fundo #f4f1ec, tinta #171717, cinza #6f6a62, linhas #ddd7cd, laranja #ff5a1f. Fonte Manrope.

- Layout em 2 colunas (.8fr / 1.2fr; 1 coluna abaixo de 820px).
- Esquerda: eyebrow "DÚVIDAS" laranja, H2 "Perguntas frequentes" (800, clamp 2.2rem–3.6rem), texto "Não achou sua resposta? Fale direto com a gente — respondemos em poucos minutos." e botão pill escuro "Chamar no WhatsApp".
- Direita: 6 itens separados por linhas. Cada pergunta é um <button> dentro de <h3> com aria-expanded e aria-controls; a resposta é uma região com role="region".
  Perguntas: "Quanto tempo leva para meu site ficar pronto?", "O site funciona bem no celular?", "Vocês cuidam da hospedagem e do domínio?", "Consigo editar o conteúdo depois?", "O site aparece no Google?", "Como funciona o pagamento?" — com respostas curtas sobre um serviço de criação de sites.
- Ícone: círculo de 32px com borda e duas barras formando "+"; ao abrir, a barra vertical gira para a horizontal (vira "−"), o círculo gira 180° e fica laranja com traço branco.

ANIMAÇÃO
- A resposta usa display:grid com grid-template-rows: 0fr (fechado) → 1fr (aberto), transição .55s cubic-bezier(.16,1,.3,1); o filho tem overflow hidden. Isso anima a altura automática.
- O texto da resposta faz fade + translateY(-8px)→0 com delay de .12s ao abrir.
- Só um item aberto por vez; o primeiro começa aberto. Respostas fechadas recebem o atributo inert (saem da navegação por teclado).`,
  study: [
    [`Animar height: auto`, `CSS não anima até <code>height:auto</code>, mas anima <code>grid-template-rows</code> de <code>0fr</code> para <code>1fr</code>! Com o filho em <code>overflow:hidden</code>, o efeito é exatamente o de altura automática.`],
    [`Ícone + / − em CSS`, `Duas barras com pseudo-elementos. Abrir = girar a vertical para 0°. Girar o círculo junto dá um movimento mais rico do que só trocar o símbolo.`],
    [`Acessibilidade de accordion`, `Botão real (teclado e leitor de tela de graça), <code>aria-expanded</code> diz se está aberto, <code>aria-controls</code> aponta a resposta e <code>inert</code> evita que o Tab entre em conteúdo fechado.`],
  ],
  try: `Transforme em "Cardápio" de restaurante: cada categoria abre uma lista de pratos com preço, e os itens entram com stagger.`,
},
{
  id: 'navbar-pill', title: 'Navbar Pílula + Menu Mobile', type: 'Componentes', niches: ['Universal'], level: 'Intermediário', free: false,
  desc: `Navbar que encolhe para uma pílula de vidro ao rolar, some ao descer e volta ao subir, com hover deslizante e menu mobile em círculo expandindo.`,
  tech: ['direção do scroll', 'backdrop-filter', 'clip-path circle', 'hamburger morph', 'indicador de hover'],
  prompt: `Crie uma navbar animada para um estúdio chamado "Forma" (logo: bolinha laranja #ff4f1f + texto). Fundo da página #fbfbf9, tinta #111, cinza #76746e. Fonte Inter Tight.

ESTADOS
- Topo: navbar fixa, largura total (máx. 1200px), sem fundo, padding 22px.
- Depois de 40px de scroll (.scrolled): o miolo encolhe para max-width 720px, desce 12px e vira pílula (raio 999px) com fundo branco 72%, backdrop-filter blur(16px) saturate(160%), borda preta 8% e sombra. Transição .7s cubic-bezier(.16,1,.3,1).
- Rolando para baixo depois de 400px: a navbar inteira sobe e some (translateY(-120%)); ao rolar para cima, volta.

CONTEÚDO
- Links "Serviços", "Projetos", "Sobre", "Blog" com indicador de hover: uma pílula cinza (preto 6%) que desliza até o link sob o mouse ajustando largura e posição (o JS mede offsetLeft/offsetWidth) e some ao sair da lista.
- Botão escuro "Orçamento".

MOBILE (< 760px)
- Esconda links e botão; mostre um hambúrguer circular escuro de 44px com 2 barras brancas que se encontram e viram um X (rotate 45° / -45°).
- Menu em tela cheia escuro que abre com clip-path circle(0 → 150%) a partir da posição do botão (canto superior direito), .8s. Links gigantes (clamp 2.4rem–3.6rem) entram de baixo, de dentro de máscaras, com stagger de 70ms após .2s.
- Enquanto aberto: a barra fica acima do menu (o X continua clicável), perde o vidro, o logo fica branco e o body trava o scroll. Atualize aria-expanded e aria-label do botão.

Inclua um hero "Role a página e veja a navbar" e 3 blocos de 60vh para dar scroll.`,
  study: [
    [`Direção do scroll`, `Guardar o último <code>scrollY</code> e comparar com o atual diz se o usuário desce (esconde) ou sobe (mostra). Libera espaço sem perder a navegação.`],
    [`Animar max-width`, `<code>max-width</code> é propriedade de layout (mais cara que transform). Para um único elemento fixo é aceitável e o resultado é muito mais natural. Saber quando quebrar a regra também é técnica.`],
    [`Menu em círculo`, `<code>clip-path: circle(0 at X Y)</code> → <code>circle(150% at X Y)</code>, com X/Y no centro do botão. O menu parece "nascer" do botão — continuidade espacial.`],
    [`Indicador que desliza`, `Um único elemento que viaja entre os links (em vez de um sublinhado por link) faz a interface "acompanhar" o olhar.`],
  ],
  try: `Destaque o link da seção visível na tela usando IntersectionObserver e deixe o indicador parado nele quando o mouse sair.`,
},
{
  id: 'dock-magnify', title: 'Dock com Magnificação', type: 'Componentes', niches: ['SaaS & IA', 'Agência'], level: 'Avançado', free: false,
  desc: `Dock estilo macOS: ícones crescem conforme a proximidade do cursor (curva gaussiana), empurram os vizinhos, têm tooltip e quicam no clique.`,
  tech: ['curva gaussiana', 'lerp', 'variáveis CSS', 'glassmorphism', 'bounce keyframes'],
  prompt: `Crie um dock de aplicativos estilo macOS sobre um "wallpaper" de gradientes (laranja #ff8a5c, roxo #8b5cf6, azul #0ea5e9 sobre #1e1036). Fonte Inter.

- Texto central: "Passe o mouse no dock" + "Escala por distância (curva gaussiana) com lerp suave".
- Dock fixo embaixo, centralizado: pílula de vidro (branco 16%, backdrop-filter blur(20px) saturate(170%), borda branca 28%, raio 24px, padding 10px 12px), itens alinhados pela base (align-items: flex-end), gap 10px.
- 9 ícones (botões) quadrados arredondados (raio 24%) de 52px (em telas estreitas a base vira min(52, (largura - 120) / 11) e a escala máxima 1.45, para caber), cada um com gradiente próprio e ícone SVG branco de traço: Início (azul), Buscar (roxo), E-mail (azul-claro), Agenda (vermelho), Música (rosa), Fotos (amarelo-laranja), Mensagens (verde), um separador vertical, Ajustes (cinza) e Lixeira (cinza claro).
- Tooltip escuro com o nome (content: attr(aria-label)) aparece acima no hover.
- Pontinho branco embaixo dos apps "abertos".

COMPORTAMENTO
- Tamanho de cada ícone = 52px × (1 + 0.9 × e^(-d² / (2 × 80²))), onde d = distância horizontal do cursor ao centro do ícone. Isso altera width/height (via variável --size), então os vizinhos são empurrados.
- Suavize com lerp de 20% por frame em requestAnimationFrame.
- Clique: o ícone quica (sobe 22px, volta, sobe 8px, volta, em .9s com easing de mola) e ganha o pontinho.
- Sem mouse por 1,5s: um cursor virtual varre o dock de um lado ao outro com seno (demo para vitrine).`,
  study: [
    [`Curva gaussiana`, `<code>e^(-d²/2σ²)</code> vale 1 no centro e cai suavemente para 0 conforme a distância. σ (sigma) controla o "raio" da lupa: maior = mais ícones afetados.`],
    [`Quando animar layout`, `Aqui mudar o tamanho real (width/height) é intencional: os vizinhos precisam ser empurrados. Com <code>scale</code> eles se sobreporiam. O custo é baixo porque são poucos elementos.`],
    [`Lerp para suavizar`, `Sem lerp os ícones mudariam de tamanho "aos pulos" junto com o mouse. Aproximando 20% por frame, o movimento fica fluido e com um atraso natural.`],
  ],
  try: `Faça uma versão vertical (dock na lateral esquerda) usando a distância no eixo Y.`,
},

/* ============================== LOADERS ============================== */
{
  id: 'loaders-pack', title: 'Pack de 8 Loaders', type: 'Loaders', niches: ['Universal'], level: 'Iniciante', free: true,
  desc: `Oito indicadores de carregamento em CSS puro: spinner cônico, dots, ondas, órbita, pulso, morph, barra indeterminada e skeleton shimmer.`,
  tech: ['conic-gradient + mask', 'animation-delay negativo', 'scaleY wave', 'border-radius morph', 'shimmer'],
  prompt: `Crie uma vitrine com 8 loaders em CSS puro numa grade 4x2 (2 colunas no mobile) de células #131317 separadas por linhas #222228, página #0d0d10, cor dos loaders verde-menta #7cf5c8, legendas em JetBrains Mono 11px #6c6c75.

01 conic spinner — círculo de 46px com conic-gradient(transparente 10%, menta) recortado em anel de 5px por uma mask radial, girando em .9s linear.
02 bouncing dots — 3 bolinhas de 12px que sobem 14px e acendem (opacidade .4→1) em 1.1s, delays 0 / .15s / .3s.
03 wave bars — 5 barras de 6x40px com scaleY .3↔1 em 1s, delays negativos de -.12s por barra (a onda já começa em andamento).
04 orbit — anel tracejado de 52px com um ponto menta (com glow) girando em 1.2s e um ponto branco menor num raio interno girando ao contrário em .8s.
05 pulse rings — 2 anéis de borda 3px que escalam 0→1 e somem em 1.6s, o segundo com delay de .8s.
06 morph — quadrado de 36px que gira 360° e vira círculo no meio do caminho (border-radius 6px → 50% → 6px) em 1.6s cubic-bezier(.65,0,.35,1).
07 indeterminate — trilho de 150x4px com um segmento de 40% que atravessa de -100% a 250% em 1.3s.
08 skeleton shimmer — mini card com avatar circular, 2 linhas e um bloco, todos com gradiente cinza (#222228 / #34343c) de 300% passando em 1.4s linear.

Acessibilidade: o primeiro loader com role="status" e aria-label="Carregando"; os outros com aria-hidden. prefers-reduced-motion: animações bem mais lentas (3s).`,
  study: [
    [`Anel com mask`, `Um círculo cheio com conic-gradient vira anel com <code>mask: radial-gradient(...transparent calc(100% - 5px), #000 ...)</code>: o centro fica transparente. Spinner com "cauda" em degradê, sem SVG.`],
    [`Delay negativo`, `<code>animation-delay: -.12s</code> faz a animação começar já adiantada. Em ondas e listas, evita o primeiro instante em que tudo está parado e sincronizado.`],
    [`Skeleton > spinner`, `Para conteúdo (cards, listas), skeletons reduzem a percepção de espera porque mostram a forma do que vem. Spinners são melhores para ações curtas (enviar, salvar).`],
  ],
  try: `Crie um 9º loader: o logo da sua marca desenhado com stroke-dashoffset em loop (desenha → apaga).`,
},

/* ============================== CURSOR ============================== */
{
  id: 'cursor-follower', title: 'Cursor Customizado', type: 'Cursor', niches: ['Agência'], level: 'Intermediário', free: false,
  desc: `Cursor de portfólio: ponto preciso + anel com atraso (lerp) que muda de estado — cresce em links, inverte as cores no título e mostra "Ver" em projetos.`,
  tech: ['lerp', 'mix-blend-mode difference', 'event delegation', '@media (pointer:fine)', 'translate3d'],
  prompt: `Crie uma página de estúdio criativo com cursor customizado. Fundo #0b0b0b, texto #f0ede6, cinza #8a867d, laranja #ff4f1f. Fontes Syne (700/800) e Inter.

CONTEÚDO
- Nav: "Estúdio Kinetic" à esquerda; "Trabalhos", "Sobre", "Contato" à direita (todos com data-cursor="link").
- H1 gigante "MOVIMENTO / É LINGUAGEM" (Syne 800, clamp 2rem–9.5rem com 8.6vw — sem estourar a largura) com data-cursor="big".
- Grade de 3 cards de projeto (proporção 4/3, raio 18px, fundos em gradiente radial laranja, roxo e ciano) com os títulos "Marca Solar", "App Órbita", "Site Maré" e data-cursor="view"; hover reduz o card para scale .97.

CURSOR (só em @media (hover:hover) and (pointer:fine); esconde o cursor nativo)
- Ponto de 8px laranja que segue o mouse exatamente.
- Anel de 40px com borda 1.5px clara e mix-blend-mode difference que segue com atraso (lerp de 15% por frame).
- Estados por classe no body, definidos pelo data-cursor do elemento sob o mouse (um único listener pointerover com closest()):
  link → o miolo do anel escala 1.8;
  big → o anel vira um círculo branco cheio em scale 4.5 (com difference, inverte as cores do título);
  view → círculo laranja em scale 2.4, o ponto some e aparece o texto "VER" centralizado no anel.
- Transições de .5s cubic-bezier(.16,1,.3,1). Mova tudo com translate3d (nunca top/left).
- Sem mouse por 2s, o cursor passeia sozinho numa elipse (demo).
- Em telas touch, esconda o cursor customizado.`,
  study: [
    [`Dois elementos, dois ritmos`, `O ponto mostra onde você está (precisão); o anel, para onde está indo (sensação). A diferença de velocidade é o que dá personalidade.`],
    [`mix-blend-mode: difference`, `Branco sobre algo claro vira escuro e vice-versa: o cursor nunca some em nenhum fundo — e no título vira uma "lente" que inverte o texto.`],
    [`Estados via data-attribute`, `Em vez de um listener por elemento, um único <code>pointerover</code> no documento lê o <code>data-cursor</code> mais próximo. Elementos novos já funcionam sem código extra.`],
    [`Respeite o dispositivo`, `<code>@media (pointer:fine)</code> garante que só quem tem mouse perde o cursor nativo. No celular não existe cursor.`],
  ],
  try: `Adicione um estado "drag" para carrosséis: o anel vira uma pílula com "‹ arraste ›" que estica levemente na direção do movimento.`,
},

/* ============================== TRANSIÇÕES ============================== */
{
  id: 'page-transition', title: 'Transição de Página em Escada', type: 'Transições', niches: ['Agência', 'Universal'], level: 'Avançado', free: false,
  desc: `Transição entre páginas com 5 colunas que sobem em escada, nome da página no meio e conteúdo novo entrando em sequência — coreografado com a Web Animations API.`,
  tech: ['Web Animations API', 'Promise.all', 'async/await', 'transform-origin swap', 'stagger'],
  prompt: `Crie uma mini-SPA de estúdio ("Kinetic®") com transição de página em escada usando a Web Animations API (element.animate). Fontes Syne (700/800) e Inter.

PÁGINAS (cada uma troca conteúdo e cores)
- Início: fundo #efe9dc, texto #141414 — "01 — Estúdio" / "IDEIAS EM / MOVIMENTO" / "Criamos marcas e sites que se movem com intenção. Clique nos links do menu para ver a transição."
- Projetos: fundo #141414, texto #efe9dc — "02 — Trabalhos" / "PROJETOS / RECENTES" / "Restaurantes, clínicas, escritórios e startups. Cada um com sua própria linguagem de movimento."
- Contato: fundo #ff4f1f, texto #141414 — "03 — Fale com a gente" / "VAMOS / CONVERSAR?" / "Conte sua ideia e retornamos em até 24 horas com uma proposta."
- Nav: logo "Kinetic®" e links em pill "Início", "Projetos", "Contato" (o ativo com borda e aria-current="page").
- H1 gigante em Syne 800 uppercase (clamp 2rem–10rem com 8vw, para "MOVIMENTO" e "CONVERSAR?" caberem na largura). Abaixo de 520px: logo 18px e links do menu menores (padding 6px 8px, 13px).

TRANSIÇÃO (easing cubic-bezier(.76,0,.24,1))
1. 5 colunas fixas (na cor do texto da página de destino) cobrem a tela: scaleY 0→1 com origem embaixo, 550ms, stagger 60ms.
2. O nome da página de destino aparece no centro (fade + sobe 20px e some, 700ms) enquanto espera 450ms.
3. Troca o conteúdo e as cores e volta ao topo.
4. Colunas descobrem: scaleY 1→0 com origem em cima, 550ms, stagger 60ms.
5. Os elementos da nova página (tag, H1, parágrafo) entram de baixo (40px) com opacidade, 900ms, stagger 90ms, easing cubic-bezier(.16,1,.3,1).
- Use Promise.all(... .finished) para esperar cada etapa e uma flag para ignorar cliques durante a transição.
- No primeiro carregamento a tela começa coberta e já executa as etapas 4 e 5 (abre a cortina).
- prefers-reduced-motion: troca direta, sem colunas.`,
  study: [
    [`Web Animations API`, `<code>el.animate(keyframes, opções)</code> é o @keyframes do JavaScript. Devolve um objeto com <code>.finished</code> (Promise) — dá para encadear etapas com <code>await</code>, como numa timeline.`],
    [`Esconder a troca`, `O segredo de toda transição de página: cobrir a tela, trocar o conteúdo enquanto ninguém vê e descobrir. A "cortina" pode ser colunas, um círculo, um bloco, o logo...`],
    [`Mudar a origem muda o sentido`, `Cobrir com origem embaixo e descobrir com origem em cima faz as colunas parecerem atravessar a tela — um movimento contínuo, não um vai-e-volta.`],
    [`View Transitions API`, `Para sites reais com várias páginas, estude também <code>document.startViewTransition()</code> e <code>@view-transition</code>: o navegador anima a troca entre páginas para você.`],
  ],
  try: `Troque as colunas por um círculo que cresce a partir do link clicado (clip-path circle usando a posição do clique).`,
},

/* ============================== LOTE 2 ============================== */
{
  id: 'hero-odontologia', title: 'Hero Odontologia', type: 'Hero', niches: ['Odontologia', 'Estética & Saúde'], level: 'Intermediário', free: false,
  desc: `Hero limpo e confiável para dentistas: palavras subindo em sequência, sublinhado desenhado à mão, dente em line-art, brilhos piscando e cards com barra de clareamento.`,
  tech: ['SVG stroke draw', 'stagger por palavra', 'sparkle keyframes', 'scaleX progress', 'pop com overshoot'],
  prompt: `Crie uma hero section para a clínica odontológica "Sorriso+" (logo: quadrado arredondado em gradiente aqua→menta com um dente branco + "Sorriso+" e "odontologia" em cinza). Fundo #f7fbfc, tinta #0f2a33, cinza #5d7a84, aqua #2bb3d1, menta #7fe0c4, gelo #e3f4f8. Fonte Outfit (300–700).

ESTRUTURA
- Navbar: logo; links "Tratamentos", "Equipe", "Convênios", "Contato"; botão pill com borda aqua mostrando o telefone "(11) 4000-0000" (hover: fundo aqua, texto branco).
- Grid 2 colunas (1.05fr / .95fr), máx. 1200px.
- Esquerda: badge gelo "● Implantes, ortodontia e estética dental"; H1 "Seu sorriso merece cuidado de verdade." (600, clamp 2.1rem–5rem) com "cuidado de verdade." em aqua e um sublinhado curvo menta (SVG, traço 7px) por baixo; parágrafo "Tecnologia digital, anestesia sem dor e uma equipe que explica cada etapa. Do check-up ao implante, tudo no mesmo lugar."; botões "Agendar consulta →" (aqua com sombra aqua) e "Ver tratamentos" (branco com borda); linha de confiança: "★ 4,9 no Google", "+8.000 sorrisos transformados", "15 anos de experiência".
- Direita: círculo gelo com gradiente radial, 2 anéis aqua pulsando (scale 1→1.25 e somem, 3s, defasados), um dente em line-art aqua (traço 3px) com preenchimento branco e um traço de brilho menta, 4 brilhos de 4 pontas (aqua e menta) espalhados e 3 cards de vidro: "Clareamento — até 8 tons mais branco" com uma barra que se preenche do amarelado ao branco, "Implante em 24h — carga imediata" e um chip "PL · Dr. Paulo Lima · CRO-SP 000000".

ANIMAÇÕES (easing cubic-bezier(.16,1,.3,1); pop com cubic-bezier(.34,1.56,.64,1))
- Cada palavra do H1 sobe 30px com fade (.9s, delay .15s + 70ms por palavra); o sublinhado se desenha (stroke-dashoffset) em 1s após 1s.
- Parágrafo, botões e linha de confiança: fade-up com delays .55s / .7s / .85s (use a propriedade translate).
- Círculo entra com scale .6→1. O dente se desenha em 2.4s (delay .6s), o preenchimento branco aparece aos 2s e o brilho menta se desenha aos 2.2s.
- Brilhos: scale 0 → 1 girando 90° e voltando a 0 em loop de 2.6s, delays diferentes.
- Cards: pop (scale .7→1) com delays 1.4s / 1.6s / 1.8s e depois flutuam ±9px em loop de 6s. A barra de clareamento cresce (scaleX) em 2s após 2.2s.
- Botões sobem 3px no hover.

RESPONSIVO: abaixo de 880px 1 coluna e esconda os links.`,
  study: [
    [`Sublinhado desenhado`, `Um SVG absoluto embaixo da palavra com um path levemente curvo e <code>stroke-linecap: round</code>. Desenhado com dashoffset depois que o título chega, ele dá o toque "feito à mão" que humaniza marcas de saúde.`],
    [`Brilhos de 4 pontas`, `Um único path de estrela animado em <code>scale + rotate + opacity</code>. Delays diferentes em cada um evitam que pisquem juntos — aleatoriedade controlada parece natural.`],
    [`Preencher depois de desenhar`, `O dente tem dois paths iguais: um só com traço (desenha) e outro só com fill branco (aparece depois). Separar contorno e preenchimento permite coreografar os dois.`],
    [`Paleta de confiança`, `Azuis-água, menta e muito branco comunicam limpeza e cuidado. O movimento é suave e sem "susto" — em saúde, motion acalma em vez de impressionar.`],
  ],
  try: `Troque o dente por um ícone de coração e a paleta por vermelho-claro + creme para transformar em hero de cardiologia ou clínica geral.`,
},
{
  id: 'hero-imobiliaria', title: 'Hero Imobiliária', type: 'Hero', niches: ['Imobiliária'], level: 'Intermediário', free: false,
  desc: `Hero para imobiliária: busca com abas deslizantes e placeholder que digita exemplos, e três cards de imóveis que se abrem em leque com mola.`,
  tech: ['spring easing', 'transform + translate (hover)', 'animated placeholder', 'sliding tab', 'CSS illustration'],
  prompt: `Crie uma hero section para a imobiliária "Vértice." (ponto final em latão). Fundo #f2efe9, tinta #14171c, cinza #6f6d68, verde-escuro #1e3a2f, latão #d9a441, linhas #dfd9ce. Fontes DM Serif Display (títulos) e Inter.

ESTRUTURA
- Navbar: logo; links "Comprar", "Alugar", "Lançamentos", "Anunciar"; botão verde "Falar com corretor".
- Grid 2 colunas (1.1fr / .9fr), máx. 1240px.
- Esquerda: eyebrow "IMOBILIÁRIA · SÃO PAULO E REGIÃO"; H1 "Encontre o lugar onde sua história começa." ("história" em itálico verde), clamp 2.8rem–5.2rem; parágrafo "Casas e apartamentos selecionados por especialistas, com visita guiada, documentação descomplicada e financiamento facilitado."
- Caixa de busca branca (raio 22px, sombra grande): abas "Comprar" / "Alugar" com um fundo escuro que desliza para a aba ativa; campo com ícone de pin e placeholder "Bairro, cidade ou condomínio"; botão latão "Buscar".
- Números: "+1.200 imóveis ativos", "R$ 2 bi em negócios", "98% recomendam" (números em DM Serif 28px).
- Direita: 3 cards de imóvel em leque (largura ~270px, raio 22px, fundo branco): "foto" feita com gradiente céu/grama e uma casinha em CSS (parede creme, telhado triangular verde com clip-path, porta latão), etiqueta ("Exclusivo", "Novo", "Com piscina"), preço em DM Serif (R$ 890.000 · Vila Madalena; R$ 1.250.000 · Jardins; R$ 2.100.000 · Alphaville, Barueri) e linha com quartos, vagas e m².

ANIMAÇÕES
- Textos e busca: fade-up de 20px em sequência (delays .05s → .6s), cubic-bezier(.16,1,.3,1), usando a propriedade translate.
- Leque: os 3 cards começam empilhados no centro (sem rotação, scale .9, opacidade 0) e se abrem para translateX(-48%) rotate(-9deg), 0 / 0deg (na frente) e 48% / 9deg, em 1.2s com mola cubic-bezier(.34,1.56,.64,1), delays .5s / .62s / .74s. Use variáveis CSS --x e --r por card.
- Hover em um card: sobe 16px usando a propriedade "translate" (somada ao transform do leque, sem desfazer a rotação), vai para a frente (z-index) e ganha sombra maior.
- Abas: o fundo escuro desliza com translateX(100%) em .5s; aria-pressed acompanha.
- Placeholder animado: digita exemplos letra a letra (65ms) com um "|" no final, espera 1.5s, apaga (30ms) e passa ao próximo: "Jardins, São Paulo", "Barra da Tijuca, Rio", "Savassi, Belo Horizonte", "Condomínio com piscina". Pausa quando o campo está focado.

RESPONSIVO: abaixo de 900px 1 coluna (grid-template-columns: minmax(0,1fr)), leque mais fechado (±28%) com overflow-x: clip, esconda os links.`,
  study: [
    [`Leque com variáveis`, `Todos os cards usam a mesma regra <code>transform: translateX(var(--x)) rotate(var(--r))</code>; cada um só define seus valores. A animação de entrada parte de um estado comum (empilhado) e o navegador interpola até o destino de cada um.`],
    [`Hover sem quebrar o transform`, `Se o hover mudasse <code>transform</code>, a rotação do leque seria perdida. A propriedade individual <code>translate</code> se soma ao transform existente — o card sobe mantendo a inclinação.`],
    [`Mola com cubic-bezier`, `<code>cubic-bezier(.34,1.56,.64,1)</code> passa do destino e volta. Em entradas de objetos (cards, fotos), dá sensação física de "acomodar".`],
    [`Placeholder vivo`, `Mostrar exemplos de busca ensina o usuário o que digitar sem textos de ajuda. Pare a animação quando o campo recebe foco, para não atrapalhar.`],
  ],
  try: `Ao clicar em "Buscar", faça os 3 cards girarem 180° (rotateY) mostrando o verso com "12 imóveis encontrados".`,
},
{
  id: 'hero-barbearia', title: 'Hero Barbearia Vintage', type: 'Hero', niches: ['Barbearia'], level: 'Intermediário', free: false,
  desc: `Hero vintage para barbearia: poste de barbeiro girando em CSS puro, lista de serviços com pontilhado que se desenha e botão "ticket" com tesoura que corta no hover.`,
  tech: ['repeating-linear-gradient loop', 'background-position', 'mask (ticket)', 'SVG transform-origin', 'scaleX leaders'],
  prompt: `Crie uma hero section para a barbearia "Navalha & Co.". Fundo quase preto com radial quente (#1e1b17 → #121110), creme #efe4cf, cinza #9c907a, vermelho #c8312c, azul #2f4a8a. Fontes Abril Fatface (display), Oswald (rótulos, uppercase, letter-spacing .14em) e Inter.

ESTRUTURA
- Navbar: logo "Navalha & Co." em Abril Fatface 26px; links "Serviços", "Barbeiros", "Produtos", "Contato" em Oswald.
- Grid 1.3fr / .7fr, máx. 1200px.
- Esquerda: "EST. 2015" em vermelho com uma linha de 34px de cada lado; H1 em 2 linhas uppercase: "Corte clássico." / "Estilo moderno." (a 2ª em vermelho), Abril Fatface clamp 3rem–6.6rem; lista de serviços em Oswald 18px uppercase com linha pontilhada entre nome e preço: Corte — R$ 50, Barba completa — R$ 40, Corte + barba — R$ 80, Pigmentação — R$ 35; botão em forma de ticket (creme, com dois recortes semicirculares nas laterais feitos com mask radial) com ícone de tesoura e "AGENDE SEU HORÁRIO"; texto "Ter a sáb · 9h às 21h · Cerveja gelada por conta da casa".
- Direita: poste de barbeiro vertical: tampa superior e inferior metálicas (gradiente cinza-prata) com uma bolinha metálica no topo, e o cilindro de vidro de 76px de largura com listras diagonais vermelho / branco / azul / branco (repeating-linear-gradient -45deg, 22px cada) e um brilho de vidro por cima (gradiente horizontal escuro → claro → escuro).

ANIMAÇÕES (easing cubic-bezier(.16,1,.3,1))
- Linhas do "EST. 2015" crescem (scaleX). H1: linhas sobem de 105% dentro de máscaras (delays .2s / .35s).
- Serviços: cada linha aparece com fade (delay .9s + 140ms por item) e a linha pontilhada cresce da esquerda (scaleX 0→1, .9s).
- Ticket e horário: fade (delays 1.5s e 1.7s). Hover no ticket: fundo branco, sobe 3px e as duas lâminas da tesoura abrem e fecham (rotate ±14° em torno do pino central, .45s alternate infinito).
- Poste: as listras sobem sem parar — background-size 100% 124.45px (88px × √2, a altura vertical de um ciclo das listras a 45°) e background-position de 0 a -124.45px em 1.6s linear infinito. O poste entra descendo 40px com fade.

RESPONSIVO: abaixo de 820px 1 coluna, poste acima do texto (cilindro de 200px), esconda os links.`,
  study: [
    [`Loop perfeito de listras diagonais`, `Listras a 45° com período de 88px se repetem na vertical a cada 88 × √2 ≈ 124,45px. Usando esse valor como altura do tile e como distância da animação, o último frame é idêntico ao primeiro.`],
    [`Ticket com mask`, `Duas máscaras radiais, uma em cada metade do botão, "furam" semicírculos nas laterais. Qualquer forma recortada (ingresso, cupom, selo) sai assim sem imagens.`],
    [`Girar partes de um ícone`, `As lâminas da tesoura são dois grupos SVG com <code>transform-origin</code> no pino (12px 12px) e <code>transform-box: view-box</code>. Girando em sentidos opostos, a tesoura "corta".`],
    [`Pontilhado que se desenha`, `O pontilhado é um <code>radial-gradient</code> repetido. Animar <code>scaleX</code> com origem à esquerda faz a linha "correr" até o preço — conduz o olho do serviço ao valor.`],
  ],
  try: `Adicione uma navalha em SVG que "desliza" sobre o título no carregamento, revelando as letras atrás dela com clip-path.`,
},
{
  id: 'carousel-coverflow', title: 'Carrossel Coverflow 3D', type: 'Carrossel', niches: ['E-commerce', 'Universal'], level: 'Avançado', free: false,
  desc: `Carrossel 3D estilo coverflow com reflexo, arrastar, teclado, dots e autoplay que pausa no hover.`,
  tech: ['perspective', 'transform por offset', 'pointer drag', '-webkit-box-reflect', 'WAAPI fade'],
  prompt: `Crie um carrossel 3D estilo coverflow para uma loja. Fundo radial #1c1b22 → #0b0b0d, texto #f5f3ee, cinza #86847e. Fontes Syne (600/800) e Inter.

ESTRUTURA
- Cabeçalho: "COLEÇÃO VERÃO 26" (pequeno, uppercase) e "Edições limitadas" (Syne 800).
- Palco com perspective 750px (overflow hidden) e 7 itens quadrados (largura min(300px, 58vw), raio 18px), cada um com gradiente próprio, um círculo translúcido (mix-blend overlay), o nome grande em Syne 800 no canto inferior e a etiqueta "Nº 01..07": Aurora (#ff9a8b→#ff6a88) R$ 189, Duna (#f6d365→#fda085) R$ 219, Maré (#84fab0→#8fd3f4) R$ 199, Brasa (#f83600→#f9d423) R$ 249, Névoa (#a1b5c4→#e2ebf0) R$ 179, Coral (#ff758c→#ff7eb3) R$ 209, Musgo (#3f5f3a→#a8c66c) R$ 229.
- Reflexo abaixo de cada capa com -webkit-box-reflect (below 10px, gradiente transparente → preto 30%).
- Abaixo: nome do item ativo (Syne 26px) e "Edição limitada · R$ X"; controles: botão circular "←", dots (o ativo vira uma pílula de 28px) e botão "→".

COMPORTAMENTO
- Todos os itens ficam no centro e são posicionados só com transform, a partir de offset = índice - ativo: translateX(offset × 58%) translateZ(-|offset| × 150px) rotateY(-sinal × 55° para vizinhos) scale(.86 nos não ativos). z-index = 100 - |offset|; com |offset| > 3 opacidade 0. Os não ativos ficam com filter brightness(.55).
- Transição de .8s cubic-bezier(.16,1,.3,1).
- Navegação: setas, dots, clicar em uma capa, teclado (← →) com o palco focado e arrastar (distância horizontal > 40px ao soltar). Um clique logo após arrastar não deve contar.
- Ao trocar, o texto de baixo faz fade + 8px (WAAPI, 450ms).
- Autoplay a cada 3s se ninguém interagiu nos últimos 4s; pausa com o mouse em cima. Começa no 4º item.
- Acessibilidade: região com aria-roledescription="carrossel", só a capa ativa recebe foco por Tab, dots com aria-current.`,
  study: [
    [`Tudo a partir do offset`, `Um único número (distância até o item ativo) define posição, profundidade, rotação, escala, camada e opacidade. Mudar o ativo e recalcular é toda a lógica — o CSS anima o resto.`],
    [`translateZ precisa de perspective`, `Sem <code>perspective</code> no pai e <code>preserve-3d</code>, translateZ e rotateY não têm profundidade. A distância da perspectiva (1200px) controla o quão "dramático" é o 3D.`],
    [`Arrastar sem biblioteca`, `Guarde o X no pointerdown e compare no pointerup. Um limiar (40px) separa clique de arraste — e uma flag evita que o clique final selecione outra capa.`],
    [`Reflexo nativo`, `<code>-webkit-box-reflect</code> cria o espelho do elemento com uma máscara em gradiente. É uma propriedade antiga, mas funciona em Chrome e Safari; no Firefox simplesmente não aparece.`],
  ],
  try: `Troque o coverflow por um "carrossel em roda": distribua os itens em um círculo com rotateY(ângulo) translateZ(raio) e gire o contêiner.`,
},
{
  id: 'menu-restaurante', title: 'Cardápio com Filtro (FLIP)', type: 'Componentes', niches: ['Restaurante'], level: 'Avançado', free: false,
  desc: `Cardápio interativo com abas e indicador deslizante; ao filtrar, os pratos deslizam para as novas posições com a técnica FLIP.`,
  tech: ['FLIP', 'Web Animations API', 'getBoundingClientRect', 'sliding indicator', 'stagger de entrada'],
  prompt: `Crie um cardápio interativo para o restaurante "Osteria Nonna". Fundo #fbf6ee, cards brancos com borda #eadfcf, tinta #2b1d14, cinza #8a7a6c, tomate #b4432a, oliva #6b7a3a. Fontes Young Serif (títulos) e DM Sans.

ESTRUTURA
- Cabeçalho centralizado: "OSTERIA NONNA" (tomate, uppercase pequeno) e "Nosso cardápio" (Young Serif, clamp 2.4rem–4.4rem).
- Abas numa pílula bege (#f1e8da): Todos, Entradas, Massas, Pratos, Sobremesas, Bebidas. Um fundo escuro desliza até a aba ativa (o JS mede offsetLeft/offsetWidth e anima transform + width em .55s); texto ativo branco; aria-pressed.
- Grade (auto-fill, mínimo 260px) com 12 pratos. Cada card: um "prato" circular de 72px feito com gradiente radial (comida colorida no centro, borda branca, aro bege), nome em Young Serif 18px, descrição curta, preço em tomate e etiqueta opcional (vegano/vegetariano em oliva, picante em tomate). Hover: o prato gira 25° e cresce 6%.
- Pratos: Burrata com pesto (58), Bruschetta clássica (36), Carpaccio (49) — entradas; Tagliatelle ao ragù (72), Carbonara (68), Nhoque ao pomodoro (64) — massas; Ossobuco (98), Filé ao funghi (112), Risoto de limão siciliano (84) — pratos; Tiramisù da casa (32), Panna cotta (29) — sobremesas; Limonada siciliana (18) — bebidas. Preços no formato "R$ 58,00".

ANIMAÇÃO — FLIP ao filtrar
1. First: guarde o getBoundingClientRect de todos os cards.
2. Aplique o filtro (atributo hidden nos que não pertencem à categoria).
3. Last: meça de novo os visíveis.
4. Invert + Play: para cada card que mudou de lugar, anime de translate(dx, dy) até none (650ms, cubic-bezier(.16,1,.3,1)) com element.animate. Cards que estavam escondidos entram com opacity 0 + scale(.9) translateY(12px) → normal (500ms, stagger 25ms).
- Na carga, todos os cards entram de baixo com stagger de 50ms.
- prefers-reduced-motion: filtra sem animar.`,
  study: [
    [`FLIP em 4 passos`, `First (mede), Last (muda o layout e mede de novo), Invert (aplica um transform que "desfaz" a mudança), Play (anima o transform até zero). O layout muda de uma vez; quem anima é só o transform — barato e suave.`],
    [`Por que não animar o grid direto`, `CSS não anima mudanças de posição causadas por reflow (um item sumir e os outros subirem). FLIP converte essa mudança de layout em um movimento de transform.`],
    [`Indicador medido`, `As abas têm larguras diferentes; o JS lê <code>offsetLeft</code> e <code>offsetWidth</code> da aba ativa e o fundo viaja até lá. Recalcule no resize e quando as fontes carregarem.`],
    [`Saídas instantâneas`, `Aqui quem sai some na hora para o layout final ficar correto. Para animar a saída também, clone o elemento em posição absoluta antes de escondê-lo.`],
  ],
  try: `Anime também a saída: antes de esconder, clone cada card que vai sair numa camada absoluta e faça ele encolher e sumir.`,
},
{
  id: 'footer-wordmark', title: 'Rodapé com Wordmark Gigante', type: 'Rodapé', niches: ['Agência', 'Universal'], level: 'Intermediário', free: false,
  desc: `Rodapé de estúdio com CTA, links que trocam de texto no hover, relógio ao vivo, "voltar ao topo" animado e a marca gigante subindo letra por letra.`,
  tech: ['IntersectionObserver', 'split por letra', 'attr() text swap', 'Intl.DateTimeFormat', 'background-clip text'],
  prompt: `Crie um rodapé de estúdio criativo ("Forma"). Página bege #f2efe8 com uma seção de 42vh "Role até o fim ↓" e o rodapé escuro #0d0d0d com cantos superiores arredondados de 32px. Texto #f2efe8, cinza #7f7c75, linhas #262626, laranja #ff5b2e. Fonte Inter Tight (400–900).

ESTRUTURA
- Topo em 4 colunas (1.4fr 1fr 1fr 1fr): CTA "Tem um projeto / em mente?" (600, clamp 2rem–3.6rem) com o e-mail "ola@forma.studio" em laranja sublinhado; coluna "NAVEGAÇÃO" (Projetos, Serviços, Sobre, Contato); "SOCIAL" (Instagram, LinkedIn, Behance, Dribbble); "ESTÚDIO" com "São Paulo · 14:32:08" (relógio ao vivo) e "Av. Paulista, 1000".
- Linha do meio: "© 2026 Forma Estúdio. Todos os direitos reservados." e "Voltar ao topo" com um círculo de 38px contendo uma seta.
- Embaixo: a palavra "FORMA" gigante (900, clamp 4rem–22rem, letter-spacing -.06em, line-height .78) ocupando a largura toda (justify-content: space-between entre as letras), com gradiente vertical creme → cinza-escuro aplicado via background-clip:text, cortada pela borda inferior.

ANIMAÇÕES (easing cubic-bezier(.16,1,.3,1))
- Wordmark dividido por letra; quando 30% dele entra na tela (IntersectionObserver), cada letra sobe de translateY(100%) para 8% em 1.1s com stagger de 70ms. Hover numa letra: ela sobe até -4% em .4s.
- E-mail: o sublinhado sai pela direita no hover (scaleX 1→0 trocando a origem) e volta.
- Links das colunas: o texto sobe e uma cópia (content: attr(data-t)) vem de baixo, .45s.
- Voltar ao topo: a seta sai por cima e outra entra por baixo no hover; o clique rola suave até o topo (scroll-behavior smooth).
- Relógio atualiza a cada segundo com Intl.DateTimeFormat no fuso America/Sao_Paulo.

RESPONSIVO: abaixo de 860px as colunas ficam 2 por linha e o CTA ocupa a largura toda.`,
  study: [
    [`A última impressão`, `O rodapé é visto por quem rolou a página toda — o visitante mais interessado. Uma marca gigante animada fecha a experiência como os créditos de um filme.`],
    [`Wordmark com space-between`, `Cada letra é um span num flex com <code>justify-content: space-between</code> e font-size em vw: a palavra sempre ocupa a largura da tela, em qualquer tamanho.`],
    [`Troca de texto com attr()`, `O span tem <code>data-t</code> com o mesmo texto; o <code>::after</code> usa <code>content: attr(data-t)</code> logo abaixo. No hover, tudo sobe 100% — efeito de "rolar" o texto sem duplicar HTML.`],
    [`Relógio com Intl`, `<code>Intl.DateTimeFormat</code> com <code>timeZone</code> mostra a hora do estúdio, não a do visitante. Um detalhe vivo que dá personalidade.`],
  ],
  try: `Faça o wordmark reagir ao scroll: quanto mais perto do fim da página, mais as letras sobem (use o progresso de scroll em vez do IntersectionObserver).`,
},
{
  id: 'dashboard-metric', title: 'Card de Métricas Animado', type: 'Dashboard', niches: ['SaaS & IA', 'E-commerce'], level: 'Avançado', free: false,
  desc: `Card de receita com gráfico de área que faz morph ao trocar o período, tooltip que segue o mouse, sparklines que se desenham e anel de meta.`,
  tech: ['SVG path dinâmico', 'Catmull-Rom → Bézier', 'tween de dados', 'tooltip HTML sobre SVG', 'stroke-dashoffset ring'],
  prompt: `Crie um mini dashboard escuro. Fundo #0a0b0e, cards #111318 com borda #1f232b (raio 20px), texto #eef1f6, cinza #7d8594, verde #4ade80, ciano #22d3ee. Fonte Inter.

LAYOUT: grade 2fr / 1fr (1 coluna abaixo de 820px).
1. Card principal: "Receita total" + valor grande ("R$ 295.000", tabular-nums) + selo verde "▲ 18,2%"; seletor de período "7 dias / 30 dias / 90 dias" (30 ativo); gráfico de área de 230px com 3 linhas de grade tracejadas, linha com gradiente ciano→verde (2.5px) e área com gradiente verde 28% → 0; eixo X com rótulos (7d: seg…dom; 30d: 1 out, 8 out, 15 out, 22 out, 31 out; 90d: ago, set, out).
2. Coluna lateral com 3 cards: "Pedidos 1.284" com sparkline ciano; "Ticket médio R$ 221" com sparkline; anel de progresso (84px, traço 9px, verde) com "Meta mensal 72%".

COMPORTAMENTO
- Cada período tem 24 pontos (gerados de forma determinística). O path é uma curva suave que passa por todos os pontos (Catmull-Rom convertido em Bézier). Use um SVG com viewBox 600×220, preserveAspectRatio="none" e vector-effect: non-scaling-stroke.
- Ao trocar o período: interpole cada ponto do valor atual para o novo em 900ms (easeOutCubic) redesenhando linha e área a cada frame (o gráfico "morpha"), e o total conta até o novo valor.
- Tooltip: no pointermove calcule o índice mais próximo pela posição X; mostre uma linha vertical, um ponto verde com halo e um balão com o valor em R$ — posicionados em HTML por porcentagem sobre o SVG.
- Na carga: os cards entram com fade + 16px em sequência, os números contam (1.4s), as sparklines se desenham (stroke-dashoffset) e o anel preenche até 72% (transição de stroke-dashoffset 1.6s com pathLength=1).`,
  study: [
    [`Curva suave pelos pontos`, `Ligar pontos com retas fica "quebrado". A conversão Catmull-Rom → Bézier calcula os pontos de controle a partir dos vizinhos: a curva passa exatamente por cada dado, sem distorcer valores.`],
    [`Morph de gráfico`, `Com o mesmo número de pontos nos dois estados, basta interpolar cada valor (<code>de + (para - de) × easing</code>) e reconstruir o path por frame. É assim que dashboards "respiram" ao trocar filtros.`],
    [`SVG elástico + HTML por cima`, `<code>preserveAspectRatio="none"</code> estica o gráfico em qualquer largura, mas distorceria círculos e texto. Por isso o ponto e o tooltip são HTML posicionados por porcentagem.`],
    [`Anel com pathLength`, `Com <code>pathLength="1"</code>, 72% de progresso é <code>stroke-dashoffset: .28</code>. Uma transição CSS faz o resto — o mesmo truque serve para qualquer barra circular.`],
  ],
  try: `Adicione um segundo dataset (ano anterior) como linha tracejada cinza e anime as duas linhas juntas ao trocar o período.`,
},
{
  id: 'bento-features', title: 'Bento Grid Animado', type: 'Cards', niches: ['SaaS & IA'], level: 'Intermediário', free: false,
  desc: `Bento grid de features onde cada bloco mostra a feature funcionando: gráfico vivo, fluxo de automação, notificações, toggle de tema, integrações, scan e IA digitando.`,
  tech: ['grid-template-areas', 'loops CSS', 'DOM prepend', 'class toggle', 'typing loop'],
  prompt: `Crie uma seção de features em bento grid para um SaaS. Fundo #0a0a0b, blocos #111113 com borda #212126 (raio 20px), texto #f1f1f3, cinza #83838d, roxo #a78bfa, verde #34d399. Fontes Inter Tight e JetBrains Mono.

- Título: "Uma plataforma. / Tudo conectado." (600, clamp 2rem–3.2rem) e "Cada bloco do bento mostra a feature em ação."
- Grade 4 colunas × 3 linhas (linhas com mínimo de 170px), gap 12px, grid-template-areas: "a a b b" / "a a c d" / "e e f g". Em tablet 2 colunas ("a a" "b b" "c d" "e e" "f g"), no mobile 1 coluna.
- Cada bloco tem um visual animado em cima e título + descrição embaixo:
  A (grande) "Analytics em tempo real" — 12 barras com gradiente roxo, cada uma oscilando scaleY .35↔1 (2.8s alternate, delays negativos), e no canto "Visitantes agora 1.284" variando a cada 900ms.
  B "Automação de ponta a ponta — Formulário → CRM → WhatsApp → venda, sem tocar em nada." — 4 nós (📝 ⚙️ 💬 ✅) ligados por fios tracejados que correm (background-position) e cada nó brilha em verde em sequência (delays de .6s).
  C "Alertas — Avisos de cada lead novo." — notificações entrando no topo a cada 2.2s (máx. 3 visíveis), cada uma desliza de -14px com fade.
  D "Tema claro/escuro — Automático e por usuário." — um switch que liga sozinho a cada 2.5s e o bloco inteiro troca para fundo claro (#f4f4f6) e texto escuro.
  E "+200 integrações" — marquee de ícones quadrados com letras coloridas e máscara nas bordas.
  F "Segurança — LGPD e criptografia." — escudo verde com uma linha de scan brilhante subindo e descendo (2.2s).
  G "IA integrada — Pergunte em português." — balão de chat em mono digitando perguntas ("Resuma as vendas de outubro", "Quais leads devo priorizar hoje?", "Crie um post sobre a promoção") com cursor ▍ piscando.
- Entrada: blocos aparecem com fade + 24px + scale .97 em stagger de 80ms. Hover: borda clareia e o bloco sobe 4px (propriedade translate).`,
  study: [
    [`Bento com grid-template-areas`, `Desenhar o mosaico com letras ("a a b b") deixa o layout legível e fácil de reorganizar por breakpoint — só reescreva as áreas.`],
    [`Mostrar em vez de contar`, `Cada bloco é uma mini demonstração da feature. O visitante entende o produto sem ler — o movimento vira argumento de venda.`],
    [`Loops independentes`, `Ritmos diferentes (2.2s, 2.5s, 2.8s, 3s) impedem que tudo se mexa ao mesmo tempo. Sincronia demais parece mecânica; leve dessincronia parece vida.`],
    [`Movimento sem sobrecarga`, `Quase tudo é transform/opacity/background-position em CSS. O JS só troca classes e textos de tempos em tempos.`],
  ],
  try: `Faça o bloco A reagir ao hover: as barras param de oscilar e mostram valores reais com tooltip.`,
},
{
  id: 'login-split', title: 'Login Split Animado', type: 'Formulários', niches: ['SaaS & IA', 'Universal'], level: 'Intermediário', free: false,
  desc: `Tela de login dividida: lado visual com blobs e depoimentos alternando; formulário com label flutuante, olho que risca, checkbox desenhado, shake no erro e botão com loading → sucesso.`,
  tech: [':placeholder-shown', 'floating label', 'shake keyframes', 'button states', 'stroke-dashoffset'],
  prompt: `Crie uma tela de login dividida em 2 colunas (só o formulário abaixo de 860px). Fundo #fafafa, tinta #0f1020, cinza #6b6f85, linhas #e3e4ec, índigo #5b5bf6, erro #e5484d, sucesso #16a34a. Fonte Plus Jakarta Sans. É apenas interface: não envie dados para lugar nenhum.

LADO VISUAL (fundo #0f1020): 3 blobs desfocados (blur 70px) índigo, rosa #ec4899 e ciano #22d3ee movendo-se lentamente (14s, 17s, 20s alternate); marca "Nexa" no topo; embaixo, depoimentos que se alternam a cada 4s com fade + 16px: "Reduzimos pela metade o tempo de resposta aos clientes no primeiro mês." — Juliana Souza · CEO, Lumière; "A melhor decisão que tomamos para organizar as vendas do escritório." — André Lima · Albuquerque & Mendes; "Configuramos tudo em uma tarde. Simples assim." — Thiago Barros · Iron Box.

FORMULÁRIO (máx. 380px, centralizado)
- "Bem-vindo de volta" (800, 30px) e "Entre para continuar no seu painel."
- Botões "Google" e "Apple" lado a lado (borda, sobem 2px no hover); divisor "ou com e-mail".
- Campos E-mail e Senha com LABEL FLUTUANTE: input com placeholder=" " e a label dentro; com foco ou preenchido (:not(:placeholder-shown)) a label sobe e diminui (translateY(-9px) scale(.78)) e fica índigo. Foco com anel índigo 12%.
- Botão de olho no campo de senha: alterna o tipo e o risco diagonal do ícone se desenha/apaga (stroke-dashoffset); aria-pressed e aria-label.
- "Lembrar de mim" com checkbox customizado (o check é desenhado com stroke-dashoffset quando marcado) e o link "Esqueci a senha".
- Botão "Entrar" escuro, largura total.
- "Não tem conta? Criar conta grátis".

COMPORTAMENTO
- Entrada: cada elemento faz fade + 14px com stagger de 70ms.
- Ao enviar: valide e-mail (regex simples) e senha (mínimo 6 caracteres). Campo inválido: borda e label vermelhas, mensagem abaixo e animação de "shake" (±6px, .45s) reiniciada a cada tentativa.
- Válido: o texto do botão some subindo e aparece um spinner (1.4s simulando a requisição), depois o botão fica verde com "✓ Tudo certo!" e volta ao normal após 2.2s.`,
  study: [
    [`Label flutuante sem JS`, `O truque é <code>placeholder=" "</code>: o seletor <code>:placeholder-shown</code> diz se o campo está vazio. <code>input:focus + label, input:not(:placeholder-shown) + label</code> move a label — sem uma linha de JavaScript.`],
    [`Erro que se sente`, `O shake imita a cabeça dizendo "não". Combinado com cor e mensagem de texto (nunca só cor), o erro fica claro para todos — inclusive para quem não distingue vermelho.`],
    [`Estados do botão`, `Normal → carregando → sucesso. Mostrar cada etapa reduz a ansiedade e evita cliques duplos (o botão fica disabled durante o carregamento).`],
    [`Ícones que se desenham`, `O risco do olho e o check do checkbox usam <code>pathLength="1"</code> + dashoffset. Micro-animações de traço deixam o formulário vivo sem distrair.`],
  ],
  try: `Adicione um medidor de força da senha abaixo do campo: uma barra que cresce e muda de cor (vermelho → amarelo → verde) conforme as regras são cumpridas.`,
},
{
  id: 'cart-fly', title: 'Adicionar ao Carrinho (voo em arco)', type: 'Cards', niches: ['E-commerce'], level: 'Avançado', free: false,
  desc: `Grade de produtos em que a imagem "voa" em arco até o carrinho ao adicionar; o ícone balança, o contador estoura e um toast confirma.`,
  tech: ['WAAPI', 'eixos com easings diferentes', 'getBoundingClientRect', 'badge pop', 'toast'],
  prompt: `Crie uma vitrine de e-commerce com animação de "adicionar ao carrinho". Fundo #f5f4f0, cards brancos com borda #e6e3dc (raio 22px), tinta #151515, cinza #7a776f, laranja #ff5a1f. Fonte Manrope.

ESTRUTURA
- Header fixo com vidro: logo "loja." (800) e botão circular de carrinho (48px) com um contador laranja no canto (escondido em scale(0) até o primeiro item).
- Título "Mais vendidos" (800) e grade (auto-fill, mínimo 230px) com 4 produtos: Fone Pulse (Cancelamento de ruído, R$ 499, fundo #ffe1d2), Relógio Orbit (GPS + batimentos, R$ 899, #dfe7ff), Câmera Lumi (Instantânea 4K, R$ 1.290, #e2f4e4), Óculos Sol 26 (Lentes polarizadas, R$ 349, #fbf0c9). Cada um com imagem quadrada no tom do produto e um ícone SVG de traço (fone, relógio, câmera, óculos), nome, descrição, preço e botão pill escuro "Adicionar".
- Hover no card: sobe 6px com sombra; o ícone cresce 8% e gira -6°.

ANIMAÇÃO AO ADICIONAR
1. Clone a imagem do produto num elemento fixed exatamente sobre ela (getBoundingClientRect).
2. Faça o clone voar até o centro do carrinho em 800ms com TRAJETÓRIA EM ARCO: o wrapper anima o translateX com easing cubic-bezier(.5,0,.9,.6) (começa devagar) e o filho anima o translateY com cubic-bezier(.1,.6,.4,1) (sobe rápido), encolhendo até scale(.12) e opacidade .6. Remova o clone ao terminar.
3. O carrinho balança (scale 1.18 + rotate -8° e volta, com mola), o contador aparece/incrementa com um "pop" (scale 1.5).
4. O botão vira verde "✓ Adicionado" por 1.6s e um toast escuro sobe do rodapé: "Fone Pulse adicionado ao carrinho" (2s).
- prefers-reduced-motion: sem o voo, só atualiza o contador e o toast.`,
  study: [
    [`Arco = dois eixos, dois easings`, `Uma trajetória curva sem matemática: anime X e Y em elementos diferentes (pai e filho) com easings diferentes. X lento no começo + Y rápido no começo = arco.`],
    [`Animar um clone`, `O card original não se move. Um clone em <code>position: fixed</code> nas mesmas coordenadas faz a viagem e é removido no final — o layout da página nunca é afetado.`],
    [`Feedback em cadeia`, `Voo → carrinho balança → contador estoura → botão confirma → toast. Cada etapa responde à anterior; o usuário tem certeza de que funcionou.`],
    [`Reiniciar o "pop"`, `Para o contador estourar a cada clique: remover a classe, forçar reflow (<code>offsetWidth</code>) e adicionar de novo.`],
  ],
  try: `Abra um mini carrinho lateral (drawer) depois do voo, com a lista de itens entrando em stagger e o total contando.`,
},
{
  id: 'micro-interactions', title: 'Pack de 8 Micro-interações', type: 'Botões', niches: ['Universal'], level: 'Iniciante', free: true,
  desc: `Oito micro-interações de produto: like com explosão, sol↔lua, checklist que risca, copiar→check, salvar, toggle com squash, enviar com avião e download com progresso.`,
  tech: ['SVG mask', 'individual transforms (scale/translate)', 'clip-path fill', 'mix-blend-mode difference', 'particles'],
  prompt: `Crie uma vitrine com 8 micro-interações numa grade 4×2 (2 colunas abaixo de 900px, 1 abaixo de 500px) de células brancas separadas por linhas #e4e2db, raio externo 22px, página #f3f2ee. Tinta #151515, cinza #8a877f, rosa #ff4f6d, azul #3b82f6, verde #16a34a. Fontes Inter e JetBrains Mono (legendas "01 like com explosão" etc., número em rosa). Molas com cubic-bezier(.34,1.56,.64,1).

01 LIKE — coração em contorno + contador "128". Ao curtir: coração enche de rosa com pop (scale .4 → 1.25 → 1), um anel rosa expande e some, 8 partículas coloridas (rosa, amarelo, azul, verde) saem em círculo (rotate(ângulo) translateY(-30px) e somem, .6s). Contador vira 129. Descurtir volta.
02 SOL ↔ LUA — botão circular. SVG com um círculo e uma máscara: no modo sol o corpo fica em scale(.56) com 8 raios; no modo lua o corpo cresce para scale(1), um círculo preto da máscara desliza para dentro e "morde" o corpo (vira lua crescente), os raios giram 90° e somem, o ícone fica lilás e a célula inteira fica escura (#15151a). .6s.
03 CHECKLIST — 3 tarefas ("Criar o layout" marcada, "Animar o hero", "Publicar o site"); ao marcar: caixa verde com pop, check desenhado (stroke-dashoffset) e o texto é riscado por uma linha que cresce da esquerda.
04 COPIAR — botão quadrado com ícone de copiar; ao clicar o ícone gira e some e um check verde entra girando, com tooltip "Copiado!" subindo; volta após 1.5s.
05 SALVAR — bookmark em contorno; ao clicar enche de azul de baixo para cima (clip-path inset 100% → 0) e quica.
06 TOGGLE COM SQUASH — switch 68×38; o botão desliza com a propriedade translate (transição com mola) e durante o movimento estica com a propriedade scale (keyframes 1.4 × .85 a 40%). role="switch" e aria-checked.
07 ENVIAR — botão escuro "Enviar" com aviãozinho; ao clicar o avião decola para cima-direita e some, reaparece vindo da esquerda (1.6s), o texto vira "Enviado ✓" e volta após 2.4s.
08 DOWNLOAD — botão com borda escura "↓ Baixar arquivo"; ao clicar uma barra escura preenche da esquerda (scaleX = progresso, 1.8s via requestAnimationFrame) enquanto o texto mostra "42%" — o texto é branco com mix-blend-mode difference (preto sobre o branco, branco sobre a barra); ao terminar fica verde "✓ Concluído" e reseta após 1.6s.`,
  study: [
    [`Micro-interação = feedback`, `Toda ação do usuário merece uma resposta visível em menos de 100ms. São esses detalhes que fazem um produto parecer "caro".`],
    [`Transforms individuais`, `<code>translate</code>, <code>scale</code> e <code>rotate</code> são propriedades separadas e se somam. No toggle, a posição usa transition em <code>translate</code> e a esticada usa keyframes em <code>scale</code> — sem conflito.`],
    [`Máscara SVG para morph`, `Sol e lua são o mesmo círculo. Uma máscara com um círculo preto que entra "come" parte do corpo: morph convincente sem trocar o path.`],
    [`Texto que se adapta ao fundo`, `<code>mix-blend-mode: difference</code> no texto branco faz ele ficar escuro sobre fundo claro e claro sobre a barra escura — legível em todo o progresso.`],
  ],
  try: `Crie a 9ª: um botão de "seguir" que vira um avatar com check e dispara confetes (reaproveite as partículas do like).`,
},
{
  id: 'text-scroll-highlight', title: 'Texto que Acende com o Scroll', type: 'Texto', niches: ['Universal', 'Agência'], level: 'Intermediário', free: true,
  desc: `Parágrafo gigante fixo na tela em que cada palavra acende no ritmo da rolagem, com palavras-chave em serif dourado — storytelling estilo Apple.`,
  tech: ['sticky', 'scroll progress', 'opacity por palavra', 'calc() com variáveis', 'rAF throttle'],
  prompt: `Crie uma seção de "scroll storytelling" em que as palavras de um parágrafo acendem conforme o usuário rola. Fundo #0b0b0c, texto #f4f1ea, destaque dourado #ffb547. Fontes Inter Tight (600) e Instrument Serif itálico.

ESTRUTURA
- Intro de 80vh: "SCROLL STORYTELLING", "Role devagar ↓" e "Cada palavra acende no ritmo da sua rolagem."
- Seção de 320vh com um contêiner sticky de 100vh centralizando o parágrafo (clamp 1.8rem–4rem, line-height 1.12, máx. 1100px): "Não fazemos apenas sites bonitos. Criamos experiências que prendem a atenção, contam a sua história e transformam visitantes em clientes — em cada rolagem, em cada clique, em cada detalhe."
- As palavras "experiências", "história" e "clientes" são destaques em Instrument Serif itálico que ficam douradas quando acendem (marque-as com colchetes no texto e remova os colchetes no JS).
- Final de 80vh: "Gostou? Esse é o efeito." e uma barra de progresso dourada fixa no rodapé (3px).

COMPORTAMENTO
- Divida o parágrafo por palavra (aria-label com a frase limpa, aria-hidden nos spans).
- progresso = -rect.top / (altura da seção - innerHeight), de 0 a 1. posição = progresso × (nº de palavras + 2).
- Cada palavra i recebe --o = clamp(posição - i, 0, 1) e a opacidade é calc(.16 + .84 × var(--o)) — todas começam em 16%.
- Destaques ganham a classe .lit (cor dourada com transição .4s) quando --o > .6.
- Scroll passivo com throttle por requestAnimationFrame. prefers-reduced-motion: tudo aceso.`,
  study: [
    [`Leitura guiada`, `O texto avança junto com o dedo: o visitante lê no ritmo certo e cada frase ganha peso. É uma das técnicas mais usadas em páginas de produto premium.`],
    [`Janela por palavra`, `<code>pos - i</code> limitado entre 0 e 1 dá a cada palavra uma transição própria. Palavras vizinhas se sobrepõem parcialmente — o "acender" corre como uma onda suave.`],
    [`Opacidade com calc()`, `O JS só escreve <code>--o</code> (0 a 1); o CSS converte em opacidade com um piso (<code>--dim</code>). Ajustar o contraste do estado apagado vira uma única variável.`],
    [`Versão CSS pura`, `Em navegadores com scroll-driven animations, dá para fazer algo parecido com <code>animation-timeline: view()</code> em cada palavra — mas o controle fino por índice ainda é mais fácil em JS.`],
  ],
  try: `Em vez de opacidade, faça cada palavra ir de blur(8px) para nítida e subir 6px conforme acende.`,
},
{
  id: 'cursor-reveal', title: 'Lanterna (Cursor Reveal)', type: 'Cursor', niches: ['Agência', 'Universal'], level: 'Intermediário', free: false,
  desc: `Duas camadas idênticas: a de baixo em contorno, a de cima colorida e revelada só dentro de um círculo de luz que segue o cursor; segurar o clique amplia a lanterna.`,
  tech: ['mask-image radial', 'variáveis CSS', 'lerp', 'text-stroke', 'idle demo'],
  prompt: `Crie um efeito de "lanterna" em tela cheia. Fundo #0a0a0a, texto #f2efe8, cinza #6f6c66. Fontes Syne (800) e Inter. Cursor crosshair.

CAMADAS (ambas fixas em tela cheia com o mesmo conteúdo e posição)
- Conteúdo: H1 "DESCUBRA / O QUE HÁ / POR TRÁS" (Syne 800, clamp 2.4rem–10rem com 9vw, line-height .86) e um parágrafo.
- Camada de baixo: título só em contorno (color transparent + -webkit-text-stroke 1.5px #3a3936) e parágrafo cinza "Mova a lanterna pela tela. Segure o clique para ampliar a luz."
- Camada de cima: fundo colorido (radiais laranja #ff5b2e e roxo #7b5cff sobre #1b0f2e), título branco, parágrafo "Cada marca tem uma história escondida. Nosso trabalho é trazê-la para a luz." e uma pílula branca "MENSAGEM SECRETA REVELADA ✦". Ela é recortada por mask-image: radial-gradient(circle var(--r) at var(--x) var(--y), preto 55%, transparente 100%).
- Dica fixa embaixo: "Mova o mouse · segure o clique para ampliar".

COMPORTAMENTO
- pointermove define o alvo; a cada frame a posição atual se aproxima 12% do alvo (lerp) e é escrita em --x/--y.
- Raio padrão 140px; segurando o clique o alvo vira 320px (lerp de 10%).
- Sem mouse por 2s, a lanterna passeia sozinha em uma curva (senos com velocidades diferentes).
- prefers-reduced-motion: mostra a camada colorida inteira, sem máscara.`,
  study: [
    [`Duas camadas, uma máscara`, `O segredo é o conteúdo idêntico nas duas camadas. A máscara radial "fura" a de cima só onde está a luz, então parece que a lanterna transforma o que ilumina.`],
    [`mask-image com variáveis`, `Variáveis CSS dentro do <code>radial-gradient</code> da máscara permitem mover e redimensionar o círculo a cada frame sem recriar estilos.`],
    [`Borda suave`, `<code>#000 55%, transparent 100%</code> cria um degradê na borda da luz — mais natural que um círculo duro.`],
    [`Usos reais`, `Revelar produto por dentro, antes/depois, mensagens escondidas em campanhas, portfólios de fotografia. Sempre deixe o conteúdo importante acessível sem a lanterna.`],
  ],
  try: `Troque a camada de cima por uma "versão raio-x" do produto (contornos internos) para uma página de lançamento de tecnologia.`,
},
{
  id: 'view-transitions', title: 'View Transitions (produto expande)', type: 'Transições', niches: ['E-commerce'], level: 'Avançado', free: false,
  desc: `Grade de perfumes em que o frasco e o título "voam" do card para a página de detalhe com a View Transitions API nativa — com fallback automático.`,
  tech: ['document.startViewTransition', 'view-transition-name', '::view-transition-group', 'shared element', 'fallback'],
  prompt: `Crie uma vitrine de perfumaria ("Essenze — perfumaria autoral") com transição de elemento compartilhado usando a View Transitions API. Fundo #f4f0ea, tinta #1d1a17, cinza #857e74, linhas #e2dbd0. Fontes Cormorant Garamond (títulos) e Inter.

GRADE (3 colunas; 2 abaixo de 820px)
- 6 cards brancos (raio 22px) com um palco colorido claro e um frasco de perfume desenhado em CSS (corpo arredondado na cor do perfume com reflexo, tampa escura e etiqueta clara), nome em Cormorant 26px e as notas:
  Âmbar (#d89a4a / fundo #f3e3cc) — Âmbar · baunilha · sândalo — R$ 389; Cedro (#7b8f6a / #e3e9dc) — Cedro · vetiver · couro — R$ 359; Lavanda (#9c8fd0 / #e8e4f6) — Lavanda · bergamota · almíscar — R$ 329; Figo (#a5556a / #f3dfe4) — Figo · folha verde · leite — R$ 349; Néroli (#e8b84a / #fbf0d2) — Flor de laranjeira · limão · mel — R$ 369; Vetiver (#5d6b78 / #e1e6ea) — Vetiver · pimenta-rosa · incenso — R$ 399.

DETALHE (2 colunas)
- Palco grande com o frasco maior; ao lado: "← Voltar à coleção", nome gigante (clamp 2.8rem–4.6rem), notas, uma frase de descrição, "R$ X · 50 ml" e o botão escuro "Adicionar à sacola".

TRANSIÇÃO
- Cada palco, frasco e título recebe um view-transition-name único (stage-ambar, bottle-ambar, title-ambar...), usado igualmente no card e no detalhe.
- Clique no card: document.startViewTransition(() => renderizar o detalhe e esconder a grade). Voltar faz o inverso.
- ::view-transition-group(*) com 0.7s e cubic-bezier(.16,1,.3,1); crossfade do root em .4s.
- No detalhe, os textos entram com fade + 16px em stagger de 70ms após .25s.
- Fallback: sem suporte à API (ou com prefers-reduced-motion) a troca é instantânea; mostre uma nota discreta quando não houver suporte.`,
  study: [
    [`Como a API funciona`, `<code>startViewTransition(callback)</code> tira uma "foto" da tela, roda o callback (que muda o DOM) e tira outra. O navegador anima entre as duas — você só descreve o antes e o depois.`],
    [`Elemento compartilhado`, `Elementos com o mesmo <code>view-transition-name</code> nas duas fotos viram um só: o navegador anima posição e tamanho de um para o outro. Nomes precisam ser únicos em cada estado.`],
    [`Estilizar a transição`, `Os pseudo-elementos <code>::view-transition-group/old/new</code> aceitam animation-duration, easing e keyframes próprios — controle total com CSS.`],
    [`Entre páginas de verdade`, `Em sites com várias páginas (mesma origem), <code>@view-transition { navigation: auto; }</code> faz o mesmo efeito ao navegar entre URLs, sem JavaScript.`],
  ],
  try: `Adicione um carrinho no topo e faça o frasco "voar" até ele usando outro view-transition-name ao clicar em "Adicionar à sacola".`,
},
{
  id: 'preloader-counter', title: 'Preloader com Contador', type: 'Loaders', niches: ['Agência', 'Universal'], level: 'Intermediário', free: false,
  desc: `Preloader de portfólio: contador gigante de 0 a 100 com frases trocando e linha de progresso; no fim, o número sai e a tela se abre ao meio revelando o site.`,
  tech: ['Web Animations API', 'async/await', 'split screen reveal', 'progresso simulado', 'replay seguro'],
  prompt: `Crie um preloader de portfólio em tela cheia ("Estúdio Kinetic"). Site por baixo: fundo #efeae0, tinta #121212, laranja #ff5b2e. Fontes Syne (800) e Inter.

SITE (aparece depois): H1 gigante "ESTÚDIO / KINETIC" (Syne 800, clamp 3.4rem–10.5rem) alinhado embaixo, cada linha dentro de uma máscara; parágrafo "Depois do preloader, o site entra em cena. Use um loader quando houver algo pesado para carregar — e mantenha-o curto."; botão "↻ Repetir" no canto superior direito.

PRELOADER (por cima de tudo)
- Duas metades escuras (#121212), de cima e de baixo, cobrindo a tela.
- No canto superior esquerdo, frases em uppercase cinza que trocam subindo dentro de uma máscara conforme o progresso: "Carregando ideias", "Ajustando pixels", "Afinando o motion", "Quase lá".
- No canto inferior direito, o contador gigante (Syne 800, clamp 5rem–18rem, tabular-nums) de 0 a 100.
- Uma linha laranja de 3px na base que cresce com scaleX conforme o progresso.

SEQUÊNCIA (Web Animations API + async/await; easing cubic-bezier(.76,0,.24,1))
1. Progresso simulado em saltos aleatórios de até 12% a cada 90–230ms até 100.
2. Espera 250ms; o número sai para cima (translateY(-100%), 600ms) dentro da sua máscara.
3. As metades se abrem: a de cima sobe 100% e a de baixo desce 100% (1s).
4. Ao mesmo tempo as linhas do título do site sobem (1.1s, cubic-bezier(.16,1,.3,1), delay 400ms + 110ms por linha) e o parágrafo aparece (delay 800ms).
5. Esconde o preloader.
- "Repetir" reinicia tudo (cancele as animações anteriores e ignore cliques durante a sequência).
- prefers-reduced-motion: sem preloader, o site já aparece pronto.`,
  study: [
    [`Quando usar preloader`, `Só quando há algo pesado (vídeo, 3D, muitas imagens) e a primeira impressão importa, como em portfólios. Em lojas e sites de serviço, prefira carregar rápido sem loader.`],
    [`Progresso honesto`, `Aqui o progresso é simulado. Num site real, conte as imagens/fontes carregadas (<code>img.decode()</code>, <code>document.fonts.ready</code>) e avance o número a partir disso.`],
    [`Abertura ao meio`, `Duas metades que se separam revelam o site com um gesto claro de "cortina". O site já está renderizado embaixo; só os véus se movem.`],
    [`Coreografia com await`, `Cada etapa espera a anterior com <code>await animation.finished</code>, e etapas simultâneas são disparadas juntas. Lê-se como um roteiro.`],
  ],
  try: `Troque a abertura ao meio por um círculo que se expande a partir do centro do número (clip-path circle) revelando o site.`,
},

];
