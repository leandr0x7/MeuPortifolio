// Motion library: each style is a live CSS/SVG card plus the direction the agent follows.
const css = `
@keyframes ms-rise{0%,12%{transform:translateY(120%);opacity:0}30%,88%{transform:none;opacity:1}100%{transform:translateY(-40%);opacity:0}}
@keyframes ms-draw{0%{stroke-dashoffset:var(--len)}55%,100%{stroke-dashoffset:0}}
@keyframes ms-bar{0%,10%{transform:scaleY(.05)}50%,100%{transform:scaleY(1)}}
@keyframes ms-pop{0%,10%{transform:scale(0)}26%{transform:scale(1.12)}34%,100%{transform:scale(1)}}
@keyframes ms-spin{to{transform:rotate(360deg)}}
@keyframes ms-rain{to{transform:translateY(150px)}}
@keyframes ms-flick{0%,100%{opacity:1}42%{opacity:1}45%{opacity:.35}48%{opacity:1}72%{opacity:.7}74%{opacity:1}}
@keyframes ms-slide{from{transform:translateX(100%)}to{transform:translateX(-100%)}}
@keyframes ms-float{50%{transform:translateY(-6px)}}
@keyframes ms-wave{50%{transform:translateX(-14px)}}
@keyframes ms-kin{0%,8%{transform:translateX(-100%)}26%,84%{transform:none}100%{transform:translateX(100%)}}
.ms{position:absolute;inset:0;overflow:hidden;font-family:Inter,sans-serif}
.ms text{font-family:inherit}
`;

const paper = 'radial-gradient(circle at 20% 15%,rgba(255,255,255,.04),transparent 50%)';
const notesFrame = (inner, bg = '#102319') => `<div class="ms" style="background:${paper},${bg}"><svg viewBox="0 0 230 136" width="100%" height="100%" aria-hidden="true"><path d="M0 0h26l-8 24-18 6zM230 0v30l-22-6-10-24zM0 136v-26l14 8 10 18z" fill="#93a096" opacity=".55"/>${inner}</svg></div>`;

export const MOTION_STYLES = [
  { name: 'Marigold', family: 'Editorial', about: 'Papel claro, Inter 800, um corte azul-noite', dir: 'fundo de papel claro, tipografia Inter 800 enorme, um único corte azul-noite atravessando a tela, acento marigold',
    html: `<div class="ms" style="background:linear-gradient(120deg,#fff 50%,#f6e5c0);color:#111;display:grid;place-items:center"><b style="font-size:21px;letter-spacing:-.03em;animation:ms-rise 4s infinite">Tudo se movimenta.</b></div>` },
  { name: 'Notas · Esboço', family: 'Papel e tinta', featured: true, about: 'Tinta sobre lápis, uma pena tangerina', dir: 'caderno de campo escuro, traços de lápis que se desenham, tinta tangerina, moldura de papel rasgado',
    html: notesFrame(`<rect x="52" y="30" width="126" height="76" fill="none" stroke="#c9d2c8" stroke-width="1" stroke-dasharray="330" style="--len:330;animation:ms-draw 4s infinite"/><text x="115" y="66" text-anchor="middle" fill="#e9eee8" font-size="13" style="font-family:'Instrument Serif',serif">Notas de campo</text><rect x="100" y="76" width="30" height="9" rx="4" fill="#ee8a3c" style="transform-origin:115px 80px;animation:ms-pop 4s infinite"/>`) },
  { name: 'Notas · Gráfico', family: 'Papel e tinta', featured: true, about: 'Um slide de papel, barras em tinta', dir: 'slide de papel verde-claro em mesa escura, barras em tinta crescendo, a última em tangerina',
    html: notesFrame(`<rect x="50" y="20" width="130" height="96" fill="#a5b89f"/><text x="115" y="37" text-anchor="middle" fill="#1b2a1f" font-size="10" style="font-family:'Instrument Serif',serif">Números que se movem</text>${[0, 1, 2, 3, 4].map((i) => `<rect x="${66 + i * 21}" y="${102 - (i + 2) * 9}" width="13" height="${(i + 2) * 9}" fill="${i === 4 ? '#e8743b' : '#1b2a1f'}" style="transform-origin:0 102px;transform-box:view-box;animation:ms-bar 4s ${i * .08}s infinite"/>`).join('')}`) },
  { name: 'Notas · Marca', family: 'Papel e tinta', featured: true, about: 'A marca bate no tempo do jingle', dir: 'selo de marca circular que bate no compasso, fundo escuro de papel, rastro de luz tangerina',
    html: notesFrame(`<g style="transform-origin:115px 62px;animation:ms-pop 2s infinite"><circle cx="115" cy="62" r="28" fill="#a5b89f" stroke="#e9eee8"/><path d="M95 62a20 20 0 0 1 40 0z" fill="#e8743b"/></g><text x="115" y="108" text-anchor="middle" fill="#e9eee8" font-size="10" style="font-family:'Instrument Serif',serif">Notas · Campo</text>`) },
  { name: 'Nanquim sumi', family: 'Papel e tinta', about: 'Um ensō num só fôlego, selo dourado', dir: 'nanquim em papel escuro, um círculo ensō pintado num só traço, selo dourado no fim',
    html: `<div class="ms" style="background:#101012"><svg viewBox="0 0 230 136" width="100%" height="100%" aria-hidden="true"><circle cx="115" cy="68" r="38" fill="none" stroke="#6d6d74" stroke-width="7" stroke-linecap="round" stroke-dasharray="225 30" style="--len:255;animation:ms-draw 4s infinite;filter:blur(.4px)"/><rect x="150" y="96" width="10" height="10" fill="#c79b3b" style="transform-origin:155px 101px;animation:ms-pop 4s .7s infinite"/></svg></div>` },
  { name: 'Carvão e compasso', family: 'Papel e tinta', about: 'Lousa de ardósia, compasso azul', dir: 'lousa de ardósia, traços de carvão, gráfico de barras com seta que sobe, número em giz, marca azul de compasso',
    html: `<div class="ms" style="background:#1d2422;color:#e8ece6"><svg viewBox="0 0 230 136" width="100%" height="100%" aria-hidden="true"><text x="24" y="28" font-size="11" fill="#e8ece6" style="font-family:Caveat,cursive">Design em movimento</text>${[0, 1, 2].map((i) => `<rect x="${40 + i * 38}" y="${112 - (i + 1) * 26}" width="28" height="${(i + 1) * 26}" fill="none" stroke="#e8ece6" style="transform-origin:0 112px;transform-box:view-box;animation:ms-bar 4s ${i * .15}s infinite"/>`).join('')}<text x="170" y="74" font-size="20" fill="#e8ece6" font-weight="600">2,4×</text></svg></div>` },
  { name: 'Chuva de pixels', family: 'Retrô', about: 'Garoa, neon laranja e uma esquina 8-bit', dir: 'cena 8-bit noturna, chuva de pixels, letreiro em neon laranja que falha, reflexo na calçada molhada',
    html: `<div class="ms" style="background:#17122d">${Array.from({ length: 30 }, (_, i) => `<i style="position:absolute;left:${(i * 37) % 230}px;top:${-10 - (i * 13) % 130}px;width:1px;height:6px;background:#9fb4ff;opacity:.6;animation:ms-rain ${.7 + (i % 5) * .15}s linear infinite"></i>`).join('')}<div style="position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);font:800 22px 'Space Mono',monospace;color:#ffd9a6;text-shadow:0 0 12px #ff8a2a,0 0 2px #fff;border:2px solid #ff8a2a;padding:3px 8px;animation:ms-flick 2.6s infinite;white-space:nowrap">MOTION</div><div style="position:absolute;left:0;right:0;bottom:0;height:26px;background:#231b3f"></div></div>` },
  { name: 'Planta técnica', family: 'Técnico', about: 'Um flange plotado em ciano', dir: 'blueprint azul com grade fina, peça técnica sendo plotada em linhas ciano, cotas que entram com precisão',
    html: `<div class="ms" style="background:linear-gradient(#1b3a4d 1px,transparent 1px) 0 0/100% 16px,linear-gradient(90deg,#1b3a4d 1px,#10293a 1px) 0 0/16px 100%"><svg viewBox="0 0 230 136" width="100%" height="100%" aria-hidden="true"><g fill="none" stroke="#9fdcec">${[32, 22, 12].map((r, i) => `<circle cx="115" cy="68" r="${r}" stroke-dasharray="210" style="--len:210;animation:ms-draw 4s ${i * .2}s infinite"/>`).join('')}<path d="M60 68h110M115 20v96" opacity=".4"/></g></svg></div>` },
  { name: 'Papel recortado', family: 'Artesanal', about: 'Camadas de papel e uma lua', dir: 'diorama de papel recortado em camadas, ondas que se movem em paralaxe, lua alaranjada, barquinho',
    html: `<div class="ms" style="background:#2a2346"><div style="position:absolute;right:42px;top:16px;width:38px;height:38px;border-radius:50%;background:#e38a62"></div><b style="position:absolute;left:18px;top:20px;color:#efe6da;font:600 15px 'Instrument Serif',serif">Motion</b>${[['#51447d', 66, 0], ['#3d3266', 86, .4], ['#2a2150', 106, .8]].map(([c, top, d]) => `<div style="position:absolute;left:-20px;right:-20px;top:${top}px;bottom:-10px;background:${c};border-radius:50% 50% 0 0/14px 14px 0 0;animation:ms-wave 3.4s ${d}s ease-in-out infinite"></div>`).join('')}</div>` },
  { name: 'Giz de cera', family: 'Artesanal', about: 'Rabiscos cheios de textura', dir: 'traços de giz de cera com textura granulada, formas rabiscadas que preenchem aos poucos, cores primárias',
    html: `<div class="ms" style="background:#161a22"><svg viewBox="0 0 230 136" width="100%" height="100%" aria-hidden="true"><path d="M30 100c30-70 40 40 70-20s30 40 60-14 20 30 44-10" fill="none" stroke="#f1c84b" stroke-width="7" stroke-linecap="round" stroke-dasharray="460" style="--len:460;animation:ms-draw 4s infinite;filter:url(#ms-rough)"/><filter id="ms-rough"><feTurbulence baseFrequency=".6" numOctaves="2"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></svg></div>` },
  { name: 'Risografia', family: 'Impressão', about: 'Duas tintas fora de registro', dir: 'impressão risográfica laranja e verde, tipografia gigante cortada na tela, meio-tom e tira de registro correndo',
    html: `<div class="ms" style="background:#1a1712"><div style="position:absolute;left:0;top:6px;white-space:nowrap;font:600 8px 'Space Mono',monospace;color:#4fcf95;animation:ms-slide 8s linear infinite">TIRAGEM DE 03 · RP 07 · IMPRESSÃO · TIRAGEM DE 03 · RP 07 · IMPRESSÃO</div><b style="position:absolute;left:-6px;top:26px;font:800 58px 'Anton',sans-serif;color:#e8622c;mix-blend-mode:screen;white-space:nowrap">MPRESSÃO</b><div style="position:absolute;left:50%;top:76px;width:60px;height:60px;margin-left:-30px;border-radius:50%;background:repeating-linear-gradient(0deg,#4fcf95 0 3px,transparent 3px 6px);animation:ms-float 3s ease-in-out infinite"></div></div>` },
  { name: 'Suíço cinético', family: 'Editorial', about: 'Grade rígida, Helvética em movimento', dir: 'tipografia suíça em grade rígida, palavras que deslizam em blocos, preto e branco com um vermelho',
    html: `<div class="ms" style="background:#efefec;color:#111"><small style="position:absolute;left:12px;top:10px;font-size:8px">Grade de 12</small><b style="position:absolute;left:10px;top:30px;font:800 58px 'Inter Tight',sans-serif;letter-spacing:-.05em;animation:ms-kin 4s infinite">Mo</b><b style="position:absolute;left:10px;bottom:6px;font:500 11px 'Inter Tight',sans-serif;color:#d0342c">design suíço</b></div>` },
].map((s, i) => ({ ...s, id: i + 1 }));

export const INSPIRATIONS = [
  'Logo surgindo de um traço único que se desenha, com brilho sutil no final.',
  'Gráfico de crescimento que sobe no ritmo de uma batida, com número contando.',
  'Abertura de podcast: ondas sonoras viram o nome do programa.',
  'Três benefícios entrando em cards, um por vez, com ícones simples.',
  'Texto cinético de uma frase forte, palavra por palavra, em tela preta.',
  'Antes e depois com uma cortina que atravessa a tela.',
  'Mapa que acende cidades uma a uma até formar uma rede.',
  'Contagem regressiva com números enormes para um lançamento.',
  'Cartão de perfil com foto, nome e @, entrando como carta de baralho.',
  'Interface fictícia de um app abrindo, com o cursor clicando no botão.',
  'Lower third elegante com nome e cargo para entrevistas.',
  'Encerramento com chamada para seguir e selo girando.',
];

export function injectMotionCss() {
  if (document.getElementById('motion-css')) return;
  const s = document.createElement('style');
  s.id = 'motion-css';
  s.textContent = css;
  document.head.append(s);
}
