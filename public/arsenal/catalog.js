// Gerado por scripts/arsenal.mjs. Não edite aqui: edite a pasta de origem.
window.CATALOG = [
 {
  "id": "hero-aurora",
  "title": "Hero Aurora IA",
  "type": "Hero",
  "niches": [
   "SaaS & IA",
   "Agência"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Hero escuro para SaaS/IA com aurora de luzes desfocadas, headline palavra por palavra com blur, botão com brilho e mockup de dashboard que \"pousa\" em 3D.",
  "tech": [
   "CSS keyframes",
   "@property",
   "filter: blur",
   "mask-image",
   "split text",
   "SVG stroke draw",
   "perspective 3D"
  ]
 },
 {
  "id": "hero-clinica",
  "title": "Hero Clínica Estética",
  "type": "Hero",
  "niches": [
   "Estética & Saúde"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Hero claro e sofisticado para clínicas: headline serifada revelada por linhas, blob orgânico que \"respira\", rosto em line-art que se desenha e cards de vidro flutuando.",
  "tech": [
   "clip-path circle",
   "border-radius morph",
   "SVG stroke draw",
   "backdrop-filter",
   "line mask reveal",
   "múltiplas animações"
  ]
 },
 {
  "id": "hero-restaurante",
  "title": "Hero Restaurante",
  "type": "Hero",
  "niches": [
   "Restaurante"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Hero quente para restaurante: headline serifada entrando letra por letra, janela em arco com tigela e vapor animado, selo giratório \"Reserve sua mesa\" e faixa marquee de pratos.",
  "tech": [
   "split por letra",
   "SVG textPath",
   "stroke-dasharray loop",
   "clip-path inset",
   "marquee CSS"
  ]
 },
 {
  "id": "hero-advocacia",
  "title": "Hero Advocacia Premium",
  "type": "Hero",
  "niches": [
   "Advocacia"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Hero sóbrio em azul-marinho e dourado: balança da justiça desenhada traço a traço, anéis girando, headline por linhas e números com contador.",
  "tech": [
   "SVG stroke draw sequencial",
   "transform-box",
   "count-up rAF",
   "scaleX/scaleY reveal",
   "toLocaleString pt-BR"
  ]
 },
 {
  "id": "hero-fitness",
  "title": "Hero Academia Kinetic",
  "type": "Hero",
  "niches": [
   "Fitness"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Hero agressivo para academias: tipografia gigante condensada entrando de lados alternados com skew, faixas inclinadas em marquee, ECG pulsando e contadores.",
  "tech": [
   "kinetic typography",
   "skewX",
   "marquee duplo",
   "stroke-dasharray loop",
   "translate vs transform",
   "count-up"
  ]
 },
 {
  "id": "hero-lancamento",
  "title": "Hero Lançamento (Infoproduto)",
  "type": "Hero",
  "niches": [
   "Infoproduto"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Hero de página de vendas: barra de urgência com contagem regressiva animada, headline com gradiente em movimento, VSL com ripple no play, CTA pulsando e prova social.",
  "tech": [
   "countdown JS",
   "reflow para reiniciar animação",
   "gradient text animado",
   "ripple ::before/::after",
   "box-shadow pulse",
   "stagger pop"
  ]
 },
 {
  "id": "lp-clinica",
  "title": "Landing Page Clínica Estética",
  "type": "Landing page",
  "niches": [
   "Estética & Saúde"
  ],
  "level": "Avançado",
  "free": false,
  "desc": "Template completo: hero animado, marquee de tratamentos, cards com hover, antes/depois arrastável, números, depoimentos, FAQ, CTA final e WhatsApp flutuante.",
  "tech": [
   "IntersectionObserver",
   "@property --pos",
   "clip-path antes/depois",
   "count-up",
   "grid accordion",
   "sticky glass nav"
  ]
 },
 {
  "id": "text-split-reveal",
  "title": "Split Text Reveal (3 estilos)",
  "type": "Texto",
  "niches": [
   "Universal"
  ],
  "level": "Iniciante",
  "free": true,
  "desc": "Três jeitos clássicos de revelar títulos: letras com máscara, palavras com blur e linhas deslizando — com botão de replay e espera das fontes.",
  "tech": [
   "split text",
   "stagger",
   "overflow mask",
   "filter blur",
   "document.fonts.ready"
  ],
  "prompt": "Crie uma página de demonstração com 3 animações de texto empilhadas verticalmente. Fundo #0c0c0d, texto #f2f2f2, destaque #ff5c35. Fontes: Inter Tight 700 (títulos), Instrument Serif itálico (destaques) e JetBrains Mono (rótulos).\n\nCada bloco tem um rótulo em mono 12px cinza (#6f6f73) com o número em laranja e um título grande (clamp 2.2rem–5rem, letter-spacing -.04em):\n01 — \"Letras com máscara · stagger 28ms\": título \"Movimento que prende o olhar\". Divida por letra (cada palavra num span com overflow hidden). Cada letra sobe de translateY(110%) rotate(8deg) (origem embaixo à esquerda) até o lugar em .9s, delay de 28ms por letra.\n02 — \"Palavras com blur · stagger 90ms\": título \"Cada palavra chega no tempo certo\" (\"no tempo certo\" em Instrument Serif itálico laranja). Divida por palavra; cada uma vai de opacidade 0, blur(12px) e translateY(.25em) até o normal em 1s, delay .7s + 90ms por palavra.\n03 — \"Linhas deslizando · stagger 120ms\": título em 2 linhas \"Design que conta\" / \"uma história.\" (\"história.\" em serif laranja). Cada linha é uma máscara; o conteúdo sobe de 100% em 1.1s, delay 1.4s + 120ms por linha.\n\nEasing de tudo: cubic-bezier(.16,1,.3,1).\n- As animações só começam depois de document.fonts.ready (adicione a classe .play no body).\n- Botão fixo no canto inferior direito \"↻ Repetir\" (mono, pill escura) que remove .play, força reflow e adiciona de novo.\n- Preserve o texto original em aria-label e marque os pedaços com aria-hidden.",
  "study": [
   [
    "Por que dividir o texto",
    "CSS anima elementos, não letras. Envolvendo cada letra/palavra num <code>span</code> com um índice <code>--i</code>, um único keyframe + <code>animation-delay: calc(var(--i) * 28ms)</code> cria a onda."
   ],
   [
    "Letras x palavras x linhas",
    "Letras = expressivo, bom para títulos curtos. Palavras = leitura natural, bom para frases. Linhas = elegante e calmo, ideal para marcas premium e textos longos."
   ],
   [
    "Esperar as fontes",
    "Se a animação começa com a fonte reserva e a web font carrega no meio, o texto \"pula\". <code>document.fonts.ready</code> é uma Promise que resolve quando as fontes estão prontas."
   ],
   [
    "Acessibilidade do split",
    "Leitores de tela leriam \"M-o-v-i...\" letra por letra. Solução: <code>aria-label</code> com a frase no pai e <code>aria-hidden=\"true\"</code> nos pedaços."
   ]
  ],
  "try": "Crie uma 4ª variação: letras entrando em ordem aleatória (delay = Math.random() × 600ms) com scale(0) → 1."
 },
 {
  "id": "text-scramble",
  "title": "Text Scramble / Decode",
  "type": "Texto",
  "niches": [
   "SaaS & IA",
   "Agência"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Efeito \"hacker\" de decodificação: frases que se embaralham em símbolos até formar o novo texto, mais links de menu que embaralham no hover.",
  "tech": [
   "requestAnimationFrame",
   "Promise / async loop",
   "innerHTML por frame",
   "steps() blink",
   "scanlines CSS"
  ]
 },
 {
  "id": "text-typewriter",
  "title": "Typewriter + Palavras Rotativas",
  "type": "Texto",
  "niches": [
   "Universal"
  ],
  "level": "Iniciante",
  "free": true,
  "desc": "Dois clássicos de headline dinâmica: máquina de escrever com cursor piscando e palavras que trocam deslizando sem o layout pular.",
  "tech": [
   "async/await timing",
   "steps() blink",
   "inline-grid stacking",
   "transition",
   "setInterval"
  ],
  "prompt": "Crie uma página com 2 headlines dinâmicas. Fundo bege #f3efe6, texto #141414, destaque laranja #ff4d00, cinza #8a857a. Fontes: Space Grotesk 700 (títulos) e Instrument Serif itálico (palavras rotativas). Títulos grandes (clamp 2.2rem–5.4rem, letter-spacing -.045em). Cada bloco tem um rótulo pequeno em uppercase cinza.\n\n01 — TYPEWRITER: \"Criamos sites para [palavra]\" — a palavra em laranja é digitada letra a letra (75ms por letra), fica 1.4s, é apagada (38ms por letra), pausa 300ms e vem a próxima: \"clínicas\", \"restaurantes\", \"advogados\", \"academias\", \"lojas\". Cursor: barra fina preta piscando com animation steps(1) a cada .9s.\n\n02 — PALAVRAS ROTATIVAS: \"Seu negócio mais [palavra]\" — palavras \"visível\", \"lucrativo\", \"memorável\", \"desejado\" em serif itálico laranja. Todas empilhadas na mesma célula de um inline-grid (grid-area 1/1) com overflow hidden, então a largura é sempre a da maior. A cada 2s a atual sai para cima (translateY(-100%) + opacidade 0) e a próxima entra de baixo (de translateY(100%) para 0), .8s cubic-bezier(.65,0,.35,1).\nNota abaixo: \"A largura do bloco é sempre a da maior palavra (grid empilhado), então o texto ao redor não \"pula\".\"\n\nCom prefers-reduced-motion: mostre só a primeira palavra, sem animar.",
  "study": [
   [
    "Typewriter com async/await",
    "Um loop infinito com <code>await wait(75)</code> entre letras fica muito mais legível do que setTimeouts aninhados. Apagar mais rápido do que digita (38ms vs 75ms) imita uma pessoa."
   ],
   [
    "Cursor com steps()",
    "<code>animation: blink .9s steps(1) infinite</code> liga/desliga sem fade — como um cursor de verdade. Com easing suave pareceria \"respirar\"."
   ],
   [
    "Empilhar com grid",
    "Colocar todos os itens em <code>grid-area:1/1</code> sobrepõe tudo na mesma célula, que assume o tamanho do maior. Truque essencial para trocar conteúdos sem layout shift."
   ],
   [
    "Três estados",
    "Classes <code>.on</code> e <code>.out</code> definem o destino; a <code>transition</code> faz o caminho. Quem sai vai para cima e quem entra vem de baixo — a direção comunica \"próximo\"."
   ]
  ],
  "try": "Faça cada palavra rotativa ter sua própria cor usando uma variável CSS por span."
 },
 {
  "id": "btn-pack",
  "title": "Pack de 8 Botões Animados",
  "type": "Botões",
  "niches": [
   "Universal"
  ],
  "level": "Iniciante",
  "free": true,
  "desc": "Oito micro-interações de botão prontas: shine, borda conic girando, fill slide, arrow swap, magnético, ripple, glow pulse e text roll por letra.",
  "tech": [
   "pseudo-elementos",
   "@property",
   "transform-origin swap",
   "pointermove",
   "spawn & remove",
   "attr()"
  ],
  "prompt": "Crie uma vitrine com 8 botões animados numa grade 4x2 (2 colunas no mobile) de células separadas por linhas de 1px (#232328), raio externo 20px, células #141417, página #0e0e10. Fonte Inter 600 15px; legendas em JetBrains Mono 11px (#6e6e76) com o número em laranja #ff5c35. Botões com raio 12px e padding 14px 24px.\n\n01 \"Comprar agora\" — SHINE: fundo #1f1f24 com borda #2e2e35; uma faixa de luz diagonal (gradiente 110°, branco 35%) atravessa da esquerda para a direita em loop de 3s (atravessa nos primeiros 40% do tempo).\n02 \"Explorar planos\" — BORDA GRADIENTE GIRANDO: borda 2px transparente com dois fundos (padding-box sólido #141417 e border-box conic-gradient laranja→amarelo→verde→azul→roxo→laranja); o ângulo gira via @property --a, 3s linear infinito.\n03 \"Ver portfólio\" — FILL SLIDE: botão vazado com borda branca; no hover um fundo branco entra pela esquerda (scaleX 0→1, origem left) e o texto fica escuro; ao sair, o fundo sai pela direita (origem right). .5s.\n04 \"Fale conosco\" — ARROW SWAP: pill laranja com um círculo branco à direita contendo uma seta; no hover a seta sai pela direita e outra entra pela esquerda (.45s).\n05 \"Botão magnético\" — pill branca; enquanto o mouse está na célula, o botão é puxado na direção do cursor (35% da distância ao centro) e o texto mais 15%; ao sair, volta com mola (cubic-bezier(.34,1.56,.64,1), .6s).\n06 \"Clique aqui\" — RIPPLE: botão azul #3da5ff; no clique nasce um círculo branco 70% na posição do clique que escala de 0 a 18 e some em .7s, e é removido no animationend.\n07 \"Garantir vaga\" — GLOW PULSE: botão verde #3dffa2 com um anel de box-shadow expandindo até 16px e sumindo em loop de 1.8s.\n08 \"Começar agora\" — TEXT ROLL: dividido por letra (JS); cada letra tem uma cópia laranja logo abaixo (::after com content: attr(data-c)); no hover todas sobem 100% revelando a cópia, com delay de 25ms por letra.\n\nEasing geral: cubic-bezier(.16,1,.3,1).",
  "study": [
   [
    "Pseudo-elementos fazem quase tudo",
    "<code>::before</code> e <code>::after</code> são camadas extras grátis: brilho (01), preenchimento (03), anéis. Com <code>overflow:hidden</code> no botão, nada vaza."
   ],
   [
    "Trocar o transform-origin",
    "No fill slide o fundo cresce a partir da esquerda e encolhe para a direita: <code>transform-origin:right</code> no estado normal e <code>left</code> no hover. O \"sentido\" muda conforme a direção."
   ],
   [
    "Botão magnético",
    "Distância do cursor ao centro × fator (0.35). Durante o movimento a transição é curta e linear (segue o mouse); ao sair, longa e com overshoot (mola). Duas transições para dois momentos."
   ],
   [
    "Criar e destruir elementos",
    "O ripple cria um <code>span</code> no clique e se remove no <code>animationend</code>. Padrão útil para partículas, confetes e feedback de toque."
   ],
   [
    "attr() no content",
    "<code>content: attr(data-c)</code> copia o valor de um atributo para o pseudo-elemento — gera a \"cópia\" da letra sem duplicar o HTML."
   ]
  ],
  "try": "Combine 02 + 05: um botão magnético com borda conic girando. Depois crie um 09: botão que \"explode\" em 6 partículas no clique."
 },
 {
  "id": "card-tilt-3d",
  "title": "Card 3D Holográfico",
  "type": "Cards",
  "niches": [
   "E-commerce",
   "Universal"
  ],
  "level": "Avançado",
  "free": false,
  "desc": "Cartão premium que inclina em 3D seguindo o mouse, com holograma arco-íris, brilho (glare), camadas em profundidade e sombra reativa.",
  "tech": [
   "perspective",
   "preserve-3d",
   "translateZ",
   "lerp",
   "mix-blend-mode",
   "variáveis CSS via JS"
  ]
 },
 {
  "id": "card-spotlight",
  "title": "Spotlight Cards",
  "type": "Cards",
  "niches": [
   "SaaS & IA",
   "Agência"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Grade de features com luz que segue o mouse e \"vaza\" pelas bordas de um card para o outro. Inclui demo automática para vitrine.",
  "tech": [
   "mask-composite",
   "radial-gradient dinâmico",
   "getBoundingClientRect",
   "pointermove delegado",
   "lissajous idle"
  ]
 },
 {
  "id": "pricing-toggle",
  "title": "Pricing com Toggle Animado",
  "type": "Cards",
  "niches": [
   "SaaS & IA",
   "Infoproduto"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Tabela de preços com toggle Mensal/Anual deslizante, números que \"rolam\" até o novo valor, plano destaque com borda girando e selo brilhante.",
  "tech": [
   "number tween rAF",
   "toggle thumb translateX",
   "@property conic border",
   "aria-pressed",
   "stagger entrance"
  ]
 },
 {
  "id": "bg-mesh-grain",
  "title": "Mesh Gradient + Grain",
  "type": "Backgrounds",
  "niches": [
   "Universal",
   "Agência"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Fundo de gradiente \"mesh\" 100% CSS com 4 luzes passeando pela tela e textura de grão de filme animada por cima.",
  "tech": [
   "@property",
   "radial-gradient",
   "feTurbulence (SVG noise)",
   "steps()",
   "mix-blend-mode overlay"
  ]
 },
 {
  "id": "bg-particles",
  "title": "Rede de Partículas",
  "type": "Backgrounds",
  "niches": [
   "SaaS & IA"
  ],
  "level": "Avançado",
  "free": false,
  "desc": "Canvas com partículas que se conectam por linhas conforme a distância e fogem do cursor — clássico de tecnologia, dados e IA.",
  "tech": [
   "Canvas 2D",
   "requestAnimationFrame",
   "devicePixelRatio",
   "distância euclidiana",
   "O(n²)"
  ]
 },
 {
  "id": "bg-shader",
  "title": "Shader WebGL Líquido",
  "type": "Backgrounds",
  "niches": [
   "Agência",
   "SaaS & IA"
  ],
  "level": "Avançado",
  "free": false,
  "desc": "Fundo em fragment shader (WebGL puro, sem bibliotecas) com ondas líquidas violeta, laranja e ciano que reagem ao mouse com inércia.",
  "tech": [
   "WebGL",
   "GLSL fragment shader",
   "domain warping",
   "uniforms",
   "lerp do mouse"
  ]
 },
 {
  "id": "scroll-reveal",
  "title": "Scroll Reveal (6 efeitos)",
  "type": "Scroll",
  "niches": [
   "Universal"
  ],
  "level": "Iniciante",
  "free": true,
  "desc": "Sistema de revelação ao rolar com IntersectionObserver: fade-up, blur, clip, scale, slide e flip 3D — com stagger automático e fallback sem JS.",
  "tech": [
   "IntersectionObserver",
   "data-attributes",
   "transition-delay calc",
   "progressive enhancement",
   "clip-path inset"
  ],
  "prompt": "Crie uma página de demonstração de \"scroll reveal\" com 6 efeitos. Fundo #fafaf7, tinta #111, cinza #77756f, linhas #e7e5df, azul #2f6bff. Fontes Inter e JetBrains Mono.\n\nESTRUTURA\n- Intro em tela cheia: H1 \"Role para revelar\", texto \"6 efeitos de entrada com IntersectionObserver + stagger automático.\" e uma seta \"↓\" quicando (translateY 10px, 1.6s).\n- 6 seções (máx. 1100px, padding 12vh). Cada uma com um rótulo em mono azul mostrando o atributo (ex.: data-reveal=\"fade-up\"), um H2 e 3 cards brancos (raio 18px, número grande azul \"01/02/03\" + texto curto explicando o efeito):\n  fade-up — \"Fade up — o clássico\" (sobe 40px)\n  blur — \"Blur in — sensação premium\" (blur 14px + scale 1.04)\n  clip — \"Clip reveal — cortina de baixo pra cima\" (clip-path inset(100% 0 0 0) → inset(0))\n  scale — \"Scale in — chega crescendo\" (scale .82)\n  left — \"Slide left — entra pela lateral\" (translateX -60px)\n  flip — \"Flip 3D — dobra para a frente\" (perspective(800px) rotateX(-40deg) translateY(30px), origem no topo)\n- Rodapé: \"Fim — role pra cima e recarregue para ver de novo.\"\n\nSISTEMA\n- Transições de .9s cubic-bezier(.16,1,.3,1) em opacity, transform, filter e clip-path, com transition-delay = índice entre irmãos × 90ms (o JS calcula o índice e grava em --i).\n- O estado escondido só vale com a classe .js no <html> (adicionada por um script no <head>) e enquanto o elemento não tiver .in. Sem JS, tudo aparece.\n- IntersectionObserver com threshold .2 e rootMargin \"0px 0px -8% 0px\": adiciona .in e para de observar (anima uma vez).\n- prefers-reduced-motion: sem transições.",
  "study": [
   [
    "IntersectionObserver",
    "Avisa quando um elemento entra/sai da tela sem escutar o scroll a cada pixel. Muito mais leve que <code>getBoundingClientRect</code> num listener de scroll."
   ],
   [
    "O estado final é o padrão",
    "O CSS normal é o elemento visível. O estado \"escondido\" só existe com <code>.js</code> e sem <code>.in</code>. Se o JavaScript falhar, o conteúdo continua lá — progressive enhancement."
   ],
   [
    "Stagger automático",
    "Em vez de escrever um delay em cada card, o JS conta a posição entre irmãos e grava <code>--i</code>; o CSS faz <code>calc(var(--i) * 90ms)</code>."
   ],
   [
    "Qual efeito usar?",
    "fade-up: padrão para tudo. blur: títulos premium. clip: imagens. scale: ícones e números. left: timelines. flip: depoimentos. Escolha 1 ou 2 por site — consistência vale mais que variedade."
   ]
  ],
  "try": "Crie um atributo data-reveal-repeat que esconde o elemento de novo ao sair da tela (sem unobserve nesse caso)."
 },
 {
  "id": "scroll-horizontal",
  "title": "Galeria Scroll Horizontal",
  "type": "Scroll",
  "niches": [
   "Agência",
   "Imobiliária"
  ],
  "level": "Avançado",
  "free": false,
  "desc": "Seção \"pinada\": o scroll vertical move uma galeria na horizontal, com parallax dentro de cada painel e barra de progresso.",
  "tech": [
   "position: sticky",
   "progresso de scroll",
   "rAF throttle",
   "translate3d",
   "parallax interno"
  ]
 },
 {
  "id": "scroll-driven-css",
  "title": "Scroll-Driven Animations (CSS puro)",
  "type": "Scroll",
  "niches": [
   "Universal"
  ],
  "level": "Avançado",
  "free": false,
  "desc": "O futuro do scroll: barra de progresso, hero que encolhe, cards, imagem com parallax e texto gigante deslizando — tudo com animation-timeline, zero JavaScript.",
  "tech": [
   "animation-timeline: scroll()",
   "animation-timeline: view()",
   "animation-range",
   "@supports",
   "sticky hero"
  ]
 },
 {
  "id": "marquee-logos",
  "title": "Marquee de Logos Infinito",
  "type": "Componentes",
  "niches": [
   "Universal"
  ],
  "level": "Iniciante",
  "free": true,
  "desc": "Duas faixas de logos em direções opostas com fade nas bordas, pausa no hover e loop perfeito sem emenda.",
  "tech": [
   "mask-image",
   "translateX(-50%) loop",
   "cloneNode",
   "animation-play-state",
   "aria-hidden"
  ],
  "prompt": "Crie uma seção \"logos de clientes\" com duas faixas de marquee infinito. Fundo #0f0f10, logos em cinza #6d6d74 (hover: #f4f4f5 e scale 1.06).\n\n- Título centralizado (13px, uppercase, letter-spacing .2em): \"+500 empresas confiam no nosso trabalho\" (\"+500 empresas\" em branco).\n- Faixa 1 (38s, para a esquerda): Northwind (círculo), Lumen (triângulo), Vértice (dois quadrados), Órbita (anel), Kaizen (forma de L), Polar (estrela).\n- Faixa 2 (46s, direção reversa): Atlas (losango), Nimbus (dois círculos), Aurora (V invertido), Solaris (círculo cheio), Bloco (retângulos), Cruzeiro (cruz).\n- Cada logo = ícone SVG simples de 28px + nome em 26px, variando as fontes: Inter 800 (tracking apertado), Playfair Display itálico 600, Space Grotesk 700 uppercase e Syne 800.\n- Faixas com mask-image linear-gradient horizontal (transparente → preto 12% → preto 88% → transparente) para fade nas bordas.\n\nTÉCNICA\n- Trilho flex com width max-content animado de translateX(0) a translateX(-50%), linear infinito.\n- JS: repete os itens até o trilho cobrir a largura da tela (no máximo 6 vezes) e depois duplica tudo; as cópias recebem aria-hidden=\"true\".\n- Espaçamento com margin-right em cada item (não use gap — com gap a metade do trilho fica desalinhada).\n- Hover na faixa pausa a animação (animation-play-state: paused). prefers-reduced-motion: sem animação.",
  "study": [
   [
    "Loop perfeito com -50%",
    "Duplicando o conteúdo, a primeira metade do trilho é idêntica à segunda. Animando até -50%, o último frame é igual ao primeiro: o salto de volta é invisível."
   ],
   [
    "margin x gap",
    "Com <code>gap</code> existem N-1 espaços — a metade do trilho fica meio espaço menor e o loop \"engasga\". Com <code>margin-right</code> em todos os itens, as duas metades ficam exatamente iguais."
   ],
   [
    "Fade nas bordas",
    "<code>mask-image</code> com gradiente horizontal deixa as extremidades transparentes: elegante e esconde o momento em que os logos entram e saem."
   ],
   [
    "Acessibilidade",
    "As cópias são decorativas: <code>aria-hidden=\"true\"</code> evita que o leitor de tela leia cada marca duas vezes. Pausar no hover ajuda quem quer ler (WCAG 2.2.2)."
   ]
  ],
  "try": "Faça a velocidade aumentar enquanto o usuário rola a página (altere a playbackRate via element.getAnimations() usando o delta do scroll)."
 },
 {
  "id": "testimonials-wall",
  "title": "Mural de Depoimentos",
  "type": "Componentes",
  "niches": [
   "Universal"
  ],
  "level": "Iniciante",
  "free": false,
  "desc": "Colunas de depoimentos rolando na vertical em velocidades e sentidos diferentes, com fade em cima e embaixo e pausa no hover.",
  "tech": [
   "marquee vertical",
   "mask-image",
   "animation-direction reverse",
   "cloneNode",
   "colunas responsivas"
  ]
 },
 {
  "id": "faq-accordion",
  "title": "FAQ Accordion Suave",
  "type": "Componentes",
  "niches": [
   "Universal"
  ],
  "level": "Iniciante",
  "free": true,
  "desc": "Accordion acessível que anima altura automática com o truque do grid 0fr→1fr, ícone + que vira − e apenas um item aberto por vez.",
  "tech": [
   "grid-template-rows 0fr→1fr",
   "aria-expanded",
   "inert",
   "ícone com pseudo-elementos",
   "single-open"
  ],
  "prompt": "Crie uma seção de FAQ com accordion animado. Fundo #f4f1ec, tinta #171717, cinza #6f6a62, linhas #ddd7cd, laranja #ff5a1f. Fonte Manrope.\n\n- Layout em 2 colunas (.8fr / 1.2fr; 1 coluna abaixo de 820px).\n- Esquerda: eyebrow \"DÚVIDAS\" laranja, H2 \"Perguntas frequentes\" (800, clamp 2.2rem–3.6rem), texto \"Não achou sua resposta? Fale direto com a gente — respondemos em poucos minutos.\" e botão pill escuro \"Chamar no WhatsApp\".\n- Direita: 6 itens separados por linhas. Cada pergunta é um <button> dentro de <h3> com aria-expanded e aria-controls; a resposta é uma região com role=\"region\".\n  Perguntas: \"Quanto tempo leva para meu site ficar pronto?\", \"O site funciona bem no celular?\", \"Vocês cuidam da hospedagem e do domínio?\", \"Consigo editar o conteúdo depois?\", \"O site aparece no Google?\", \"Como funciona o pagamento?\" — com respostas curtas sobre um serviço de criação de sites.\n- Ícone: círculo de 32px com borda e duas barras formando \"+\"; ao abrir, a barra vertical gira para a horizontal (vira \"−\"), o círculo gira 180° e fica laranja com traço branco.\n\nANIMAÇÃO\n- A resposta usa display:grid com grid-template-rows: 0fr (fechado) → 1fr (aberto), transição .55s cubic-bezier(.16,1,.3,1); o filho tem overflow hidden. Isso anima a altura automática.\n- O texto da resposta faz fade + translateY(-8px)→0 com delay de .12s ao abrir.\n- Só um item aberto por vez; o primeiro começa aberto. Respostas fechadas recebem o atributo inert (saem da navegação por teclado).",
  "study": [
   [
    "Animar height: auto",
    "CSS não anima até <code>height:auto</code>, mas anima <code>grid-template-rows</code> de <code>0fr</code> para <code>1fr</code>! Com o filho em <code>overflow:hidden</code>, o efeito é exatamente o de altura automática."
   ],
   [
    "Ícone + / − em CSS",
    "Duas barras com pseudo-elementos. Abrir = girar a vertical para 0°. Girar o círculo junto dá um movimento mais rico do que só trocar o símbolo."
   ],
   [
    "Acessibilidade de accordion",
    "Botão real (teclado e leitor de tela de graça), <code>aria-expanded</code> diz se está aberto, <code>aria-controls</code> aponta a resposta e <code>inert</code> evita que o Tab entre em conteúdo fechado."
   ]
  ],
  "try": "Transforme em \"Cardápio\" de restaurante: cada categoria abre uma lista de pratos com preço, e os itens entram com stagger."
 },
 {
  "id": "navbar-pill",
  "title": "Navbar Pílula + Menu Mobile",
  "type": "Componentes",
  "niches": [
   "Universal"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Navbar que encolhe para uma pílula de vidro ao rolar, some ao descer e volta ao subir, com hover deslizante e menu mobile em círculo expandindo.",
  "tech": [
   "direção do scroll",
   "backdrop-filter",
   "clip-path circle",
   "hamburger morph",
   "indicador de hover"
  ]
 },
 {
  "id": "dock-magnify",
  "title": "Dock com Magnificação",
  "type": "Componentes",
  "niches": [
   "SaaS & IA",
   "Agência"
  ],
  "level": "Avançado",
  "free": false,
  "desc": "Dock estilo macOS: ícones crescem conforme a proximidade do cursor (curva gaussiana), empurram os vizinhos, têm tooltip e quicam no clique.",
  "tech": [
   "curva gaussiana",
   "lerp",
   "variáveis CSS",
   "glassmorphism",
   "bounce keyframes"
  ]
 },
 {
  "id": "loaders-pack",
  "title": "Pack de 8 Loaders",
  "type": "Loaders",
  "niches": [
   "Universal"
  ],
  "level": "Iniciante",
  "free": true,
  "desc": "Oito indicadores de carregamento em CSS puro: spinner cônico, dots, ondas, órbita, pulso, morph, barra indeterminada e skeleton shimmer.",
  "tech": [
   "conic-gradient + mask",
   "animation-delay negativo",
   "scaleY wave",
   "border-radius morph",
   "shimmer"
  ],
  "prompt": "Crie uma vitrine com 8 loaders em CSS puro numa grade 4x2 (2 colunas no mobile) de células #131317 separadas por linhas #222228, página #0d0d10, cor dos loaders verde-menta #7cf5c8, legendas em JetBrains Mono 11px #6c6c75.\n\n01 conic spinner — círculo de 46px com conic-gradient(transparente 10%, menta) recortado em anel de 5px por uma mask radial, girando em .9s linear.\n02 bouncing dots — 3 bolinhas de 12px que sobem 14px e acendem (opacidade .4→1) em 1.1s, delays 0 / .15s / .3s.\n03 wave bars — 5 barras de 6x40px com scaleY .3↔1 em 1s, delays negativos de -.12s por barra (a onda já começa em andamento).\n04 orbit — anel tracejado de 52px com um ponto menta (com glow) girando em 1.2s e um ponto branco menor num raio interno girando ao contrário em .8s.\n05 pulse rings — 2 anéis de borda 3px que escalam 0→1 e somem em 1.6s, o segundo com delay de .8s.\n06 morph — quadrado de 36px que gira 360° e vira círculo no meio do caminho (border-radius 6px → 50% → 6px) em 1.6s cubic-bezier(.65,0,.35,1).\n07 indeterminate — trilho de 150x4px com um segmento de 40% que atravessa de -100% a 250% em 1.3s.\n08 skeleton shimmer — mini card com avatar circular, 2 linhas e um bloco, todos com gradiente cinza (#222228 / #34343c) de 300% passando em 1.4s linear.\n\nAcessibilidade: o primeiro loader com role=\"status\" e aria-label=\"Carregando\"; os outros com aria-hidden. prefers-reduced-motion: animações bem mais lentas (3s).",
  "study": [
   [
    "Anel com mask",
    "Um círculo cheio com conic-gradient vira anel com <code>mask: radial-gradient(...transparent calc(100% - 5px), #000 ...)</code>: o centro fica transparente. Spinner com \"cauda\" em degradê, sem SVG."
   ],
   [
    "Delay negativo",
    "<code>animation-delay: -.12s</code> faz a animação começar já adiantada. Em ondas e listas, evita o primeiro instante em que tudo está parado e sincronizado."
   ],
   [
    "Skeleton > spinner",
    "Para conteúdo (cards, listas), skeletons reduzem a percepção de espera porque mostram a forma do que vem. Spinners são melhores para ações curtas (enviar, salvar)."
   ]
  ],
  "try": "Crie um 9º loader: o logo da sua marca desenhado com stroke-dashoffset em loop (desenha → apaga)."
 },
 {
  "id": "cursor-follower",
  "title": "Cursor Customizado",
  "type": "Cursor",
  "niches": [
   "Agência"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Cursor de portfólio: ponto preciso + anel com atraso (lerp) que muda de estado — cresce em links, inverte as cores no título e mostra \"Ver\" em projetos.",
  "tech": [
   "lerp",
   "mix-blend-mode difference",
   "event delegation",
   "@media (pointer:fine)",
   "translate3d"
  ]
 },
 {
  "id": "page-transition",
  "title": "Transição de Página em Escada",
  "type": "Transições",
  "niches": [
   "Agência",
   "Universal"
  ],
  "level": "Avançado",
  "free": false,
  "desc": "Transição entre páginas com 5 colunas que sobem em escada, nome da página no meio e conteúdo novo entrando em sequência — coreografado com a Web Animations API.",
  "tech": [
   "Web Animations API",
   "Promise.all",
   "async/await",
   "transform-origin swap",
   "stagger"
  ]
 },
 {
  "id": "hero-odontologia",
  "title": "Hero Odontologia",
  "type": "Hero",
  "niches": [
   "Odontologia",
   "Estética & Saúde"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Hero limpo e confiável para dentistas: palavras subindo em sequência, sublinhado desenhado à mão, dente em line-art, brilhos piscando e cards com barra de clareamento.",
  "tech": [
   "SVG stroke draw",
   "stagger por palavra",
   "sparkle keyframes",
   "scaleX progress",
   "pop com overshoot"
  ]
 },
 {
  "id": "hero-imobiliaria",
  "title": "Hero Imobiliária",
  "type": "Hero",
  "niches": [
   "Imobiliária"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Hero para imobiliária: busca com abas deslizantes e placeholder que digita exemplos, e três cards de imóveis que se abrem em leque com mola.",
  "tech": [
   "spring easing",
   "transform + translate (hover)",
   "animated placeholder",
   "sliding tab",
   "CSS illustration"
  ]
 },
 {
  "id": "hero-barbearia",
  "title": "Hero Barbearia Vintage",
  "type": "Hero",
  "niches": [
   "Barbearia"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Hero vintage para barbearia: poste de barbeiro girando em CSS puro, lista de serviços com pontilhado que se desenha e botão \"ticket\" com tesoura que corta no hover.",
  "tech": [
   "repeating-linear-gradient loop",
   "background-position",
   "mask (ticket)",
   "SVG transform-origin",
   "scaleX leaders"
  ]
 },
 {
  "id": "carousel-coverflow",
  "title": "Carrossel Coverflow 3D",
  "type": "Carrossel",
  "niches": [
   "E-commerce",
   "Universal"
  ],
  "level": "Avançado",
  "free": false,
  "desc": "Carrossel 3D estilo coverflow com reflexo, arrastar, teclado, dots e autoplay que pausa no hover.",
  "tech": [
   "perspective",
   "transform por offset",
   "pointer drag",
   "-webkit-box-reflect",
   "WAAPI fade"
  ]
 },
 {
  "id": "menu-restaurante",
  "title": "Cardápio com Filtro (FLIP)",
  "type": "Componentes",
  "niches": [
   "Restaurante"
  ],
  "level": "Avançado",
  "free": false,
  "desc": "Cardápio interativo com abas e indicador deslizante; ao filtrar, os pratos deslizam para as novas posições com a técnica FLIP.",
  "tech": [
   "FLIP",
   "Web Animations API",
   "getBoundingClientRect",
   "sliding indicator",
   "stagger de entrada"
  ]
 },
 {
  "id": "footer-wordmark",
  "title": "Rodapé com Wordmark Gigante",
  "type": "Rodapé",
  "niches": [
   "Agência",
   "Universal"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Rodapé de estúdio com CTA, links que trocam de texto no hover, relógio ao vivo, \"voltar ao topo\" animado e a marca gigante subindo letra por letra.",
  "tech": [
   "IntersectionObserver",
   "split por letra",
   "attr() text swap",
   "Intl.DateTimeFormat",
   "background-clip text"
  ]
 },
 {
  "id": "dashboard-metric",
  "title": "Card de Métricas Animado",
  "type": "Dashboard",
  "niches": [
   "SaaS & IA",
   "E-commerce"
  ],
  "level": "Avançado",
  "free": false,
  "desc": "Card de receita com gráfico de área que faz morph ao trocar o período, tooltip que segue o mouse, sparklines que se desenham e anel de meta.",
  "tech": [
   "SVG path dinâmico",
   "Catmull-Rom → Bézier",
   "tween de dados",
   "tooltip HTML sobre SVG",
   "stroke-dashoffset ring"
  ]
 },
 {
  "id": "bento-features",
  "title": "Bento Grid Animado",
  "type": "Cards",
  "niches": [
   "SaaS & IA"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Bento grid de features onde cada bloco mostra a feature funcionando: gráfico vivo, fluxo de automação, notificações, toggle de tema, integrações, scan e IA digitando.",
  "tech": [
   "grid-template-areas",
   "loops CSS",
   "DOM prepend",
   "class toggle",
   "typing loop"
  ]
 },
 {
  "id": "login-split",
  "title": "Login Split Animado",
  "type": "Formulários",
  "niches": [
   "SaaS & IA",
   "Universal"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Tela de login dividida: lado visual com blobs e depoimentos alternando; formulário com label flutuante, olho que risca, checkbox desenhado, shake no erro e botão com loading → sucesso.",
  "tech": [
   ":placeholder-shown",
   "floating label",
   "shake keyframes",
   "button states",
   "stroke-dashoffset"
  ]
 },
 {
  "id": "cart-fly",
  "title": "Adicionar ao Carrinho (voo em arco)",
  "type": "Cards",
  "niches": [
   "E-commerce"
  ],
  "level": "Avançado",
  "free": false,
  "desc": "Grade de produtos em que a imagem \"voa\" em arco até o carrinho ao adicionar; o ícone balança, o contador estoura e um toast confirma.",
  "tech": [
   "WAAPI",
   "eixos com easings diferentes",
   "getBoundingClientRect",
   "badge pop",
   "toast"
  ]
 },
 {
  "id": "micro-interactions",
  "title": "Pack de 8 Micro-interações",
  "type": "Botões",
  "niches": [
   "Universal"
  ],
  "level": "Iniciante",
  "free": true,
  "desc": "Oito micro-interações de produto: like com explosão, sol↔lua, checklist que risca, copiar→check, salvar, toggle com squash, enviar com avião e download com progresso.",
  "tech": [
   "SVG mask",
   "individual transforms (scale/translate)",
   "clip-path fill",
   "mix-blend-mode difference",
   "particles"
  ],
  "prompt": "Crie uma vitrine com 8 micro-interações numa grade 4×2 (2 colunas abaixo de 900px, 1 abaixo de 500px) de células brancas separadas por linhas #e4e2db, raio externo 22px, página #f3f2ee. Tinta #151515, cinza #8a877f, rosa #ff4f6d, azul #3b82f6, verde #16a34a. Fontes Inter e JetBrains Mono (legendas \"01 like com explosão\" etc., número em rosa). Molas com cubic-bezier(.34,1.56,.64,1).\n\n01 LIKE — coração em contorno + contador \"128\". Ao curtir: coração enche de rosa com pop (scale .4 → 1.25 → 1), um anel rosa expande e some, 8 partículas coloridas (rosa, amarelo, azul, verde) saem em círculo (rotate(ângulo) translateY(-30px) e somem, .6s). Contador vira 129. Descurtir volta.\n02 SOL ↔ LUA — botão circular. SVG com um círculo e uma máscara: no modo sol o corpo fica em scale(.56) com 8 raios; no modo lua o corpo cresce para scale(1), um círculo preto da máscara desliza para dentro e \"morde\" o corpo (vira lua crescente), os raios giram 90° e somem, o ícone fica lilás e a célula inteira fica escura (#15151a). .6s.\n03 CHECKLIST — 3 tarefas (\"Criar o layout\" marcada, \"Animar o hero\", \"Publicar o site\"); ao marcar: caixa verde com pop, check desenhado (stroke-dashoffset) e o texto é riscado por uma linha que cresce da esquerda.\n04 COPIAR — botão quadrado com ícone de copiar; ao clicar o ícone gira e some e um check verde entra girando, com tooltip \"Copiado!\" subindo; volta após 1.5s.\n05 SALVAR — bookmark em contorno; ao clicar enche de azul de baixo para cima (clip-path inset 100% → 0) e quica.\n06 TOGGLE COM SQUASH — switch 68×38; o botão desliza com a propriedade translate (transição com mola) e durante o movimento estica com a propriedade scale (keyframes 1.4 × .85 a 40%). role=\"switch\" e aria-checked.\n07 ENVIAR — botão escuro \"Enviar\" com aviãozinho; ao clicar o avião decola para cima-direita e some, reaparece vindo da esquerda (1.6s), o texto vira \"Enviado ✓\" e volta após 2.4s.\n08 DOWNLOAD — botão com borda escura \"↓ Baixar arquivo\"; ao clicar uma barra escura preenche da esquerda (scaleX = progresso, 1.8s via requestAnimationFrame) enquanto o texto mostra \"42%\" — o texto é branco com mix-blend-mode difference (preto sobre o branco, branco sobre a barra); ao terminar fica verde \"✓ Concluído\" e reseta após 1.6s.",
  "study": [
   [
    "Micro-interação = feedback",
    "Toda ação do usuário merece uma resposta visível em menos de 100ms. São esses detalhes que fazem um produto parecer \"caro\"."
   ],
   [
    "Transforms individuais",
    "<code>translate</code>, <code>scale</code> e <code>rotate</code> são propriedades separadas e se somam. No toggle, a posição usa transition em <code>translate</code> e a esticada usa keyframes em <code>scale</code> — sem conflito."
   ],
   [
    "Máscara SVG para morph",
    "Sol e lua são o mesmo círculo. Uma máscara com um círculo preto que entra \"come\" parte do corpo: morph convincente sem trocar o path."
   ],
   [
    "Texto que se adapta ao fundo",
    "<code>mix-blend-mode: difference</code> no texto branco faz ele ficar escuro sobre fundo claro e claro sobre a barra escura — legível em todo o progresso."
   ]
  ],
  "try": "Crie a 9ª: um botão de \"seguir\" que vira um avatar com check e dispara confetes (reaproveite as partículas do like)."
 },
 {
  "id": "text-scroll-highlight",
  "title": "Texto que Acende com o Scroll",
  "type": "Texto",
  "niches": [
   "Universal",
   "Agência"
  ],
  "level": "Intermediário",
  "free": true,
  "desc": "Parágrafo gigante fixo na tela em que cada palavra acende no ritmo da rolagem, com palavras-chave em serif dourado — storytelling estilo Apple.",
  "tech": [
   "sticky",
   "scroll progress",
   "opacity por palavra",
   "calc() com variáveis",
   "rAF throttle"
  ],
  "prompt": "Crie uma seção de \"scroll storytelling\" em que as palavras de um parágrafo acendem conforme o usuário rola. Fundo #0b0b0c, texto #f4f1ea, destaque dourado #ffb547. Fontes Inter Tight (600) e Instrument Serif itálico.\n\nESTRUTURA\n- Intro de 80vh: \"SCROLL STORYTELLING\", \"Role devagar ↓\" e \"Cada palavra acende no ritmo da sua rolagem.\"\n- Seção de 320vh com um contêiner sticky de 100vh centralizando o parágrafo (clamp 1.8rem–4rem, line-height 1.12, máx. 1100px): \"Não fazemos apenas sites bonitos. Criamos experiências que prendem a atenção, contam a sua história e transformam visitantes em clientes — em cada rolagem, em cada clique, em cada detalhe.\"\n- As palavras \"experiências\", \"história\" e \"clientes\" são destaques em Instrument Serif itálico que ficam douradas quando acendem (marque-as com colchetes no texto e remova os colchetes no JS).\n- Final de 80vh: \"Gostou? Esse é o efeito.\" e uma barra de progresso dourada fixa no rodapé (3px).\n\nCOMPORTAMENTO\n- Divida o parágrafo por palavra (aria-label com a frase limpa, aria-hidden nos spans).\n- progresso = -rect.top / (altura da seção - innerHeight), de 0 a 1. posição = progresso × (nº de palavras + 2).\n- Cada palavra i recebe --o = clamp(posição - i, 0, 1) e a opacidade é calc(.16 + .84 × var(--o)) — todas começam em 16%.\n- Destaques ganham a classe .lit (cor dourada com transição .4s) quando --o > .6.\n- Scroll passivo com throttle por requestAnimationFrame. prefers-reduced-motion: tudo aceso.",
  "study": [
   [
    "Leitura guiada",
    "O texto avança junto com o dedo: o visitante lê no ritmo certo e cada frase ganha peso. É uma das técnicas mais usadas em páginas de produto premium."
   ],
   [
    "Janela por palavra",
    "<code>pos - i</code> limitado entre 0 e 1 dá a cada palavra uma transição própria. Palavras vizinhas se sobrepõem parcialmente — o \"acender\" corre como uma onda suave."
   ],
   [
    "Opacidade com calc()",
    "O JS só escreve <code>--o</code> (0 a 1); o CSS converte em opacidade com um piso (<code>--dim</code>). Ajustar o contraste do estado apagado vira uma única variável."
   ],
   [
    "Versão CSS pura",
    "Em navegadores com scroll-driven animations, dá para fazer algo parecido com <code>animation-timeline: view()</code> em cada palavra — mas o controle fino por índice ainda é mais fácil em JS."
   ]
  ],
  "try": "Em vez de opacidade, faça cada palavra ir de blur(8px) para nítida e subir 6px conforme acende."
 },
 {
  "id": "cursor-reveal",
  "title": "Lanterna (Cursor Reveal)",
  "type": "Cursor",
  "niches": [
   "Agência",
   "Universal"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Duas camadas idênticas: a de baixo em contorno, a de cima colorida e revelada só dentro de um círculo de luz que segue o cursor; segurar o clique amplia a lanterna.",
  "tech": [
   "mask-image radial",
   "variáveis CSS",
   "lerp",
   "text-stroke",
   "idle demo"
  ]
 },
 {
  "id": "view-transitions",
  "title": "View Transitions (produto expande)",
  "type": "Transições",
  "niches": [
   "E-commerce"
  ],
  "level": "Avançado",
  "free": false,
  "desc": "Grade de perfumes em que o frasco e o título \"voam\" do card para a página de detalhe com a View Transitions API nativa — com fallback automático.",
  "tech": [
   "document.startViewTransition",
   "view-transition-name",
   "::view-transition-group",
   "shared element",
   "fallback"
  ]
 },
 {
  "id": "preloader-counter",
  "title": "Preloader com Contador",
  "type": "Loaders",
  "niches": [
   "Agência",
   "Universal"
  ],
  "level": "Intermediário",
  "free": false,
  "desc": "Preloader de portfólio: contador gigante de 0 a 100 com frases trocando e linha de progresso; no fim, o número sai e a tela se abre ao meio revelando o site.",
  "tech": [
   "Web Animations API",
   "async/await",
   "split screen reveal",
   "progresso simulado",
   "replay seguro"
  ]
 }
]
