// Catalog and pure helpers used by both the browser and the render pipeline.

export const STEPS = [
  ['video', 'Vídeo'], ['corte', 'Corte e áudio'], ['estilo', 'Estilo'],
  ['fontes', 'Fontes'], ['cores', 'Cores'], ['grade', 'Cor da imagem'],
  ['som', 'Som'], ['refs', 'Referências'], ['entrega', 'Entrega'],
];

const role = (bg, text, accent, support, accent2) => ({ bg, text, accent, support, accent2 });

export const STYLES = {
  pulso: {
    name: 'Pulso', tone: 'claro', pace: 'ritmo rápido', tags: ['interface recriada', 'assets reais'],
    summary: 'Cada frase falada ganha a própria tela, que nasce vazia e se monta em um quinto de segundo.',
    points: ['Corte seco no começo de cada frase', 'Três layouts: dividido, motion cheio, rosto cheio', 'Legenda em pílula de 1 a 3 palavras'],
    use: 'Tutorial curto, lista de ferramentas, dica com prova na tela.',
    fonts: ['Inter Tight', 'Inter'], heroStyle: 'normal', heroWeight: 700,
    native: role('#f7f7f4', '#141414', '#3d6fd9', '#e8e8e2', '#e0813a'),
    capWords: 3, heroSize: 150,
  },
  aura: {
    name: 'Aura', tone: 'escuro', pace: 'ritmo rápido', tags: ['recorte do apresentador'],
    summary: 'Palavras enormes passam pelo quadro com brilho; tudo entra desfocado e resolve em foco.',
    points: ['Palavra-herói grande, com brilho', 'Pílula escura translúcida na costura', 'Entrada por destaque que resolve em foco'],
    use: 'Opinião forte, frase de efeito, conteúdo noturno e cinematográfico.',
    fonts: ['Instrument Serif', 'Inter'], heroStyle: 'italic', heroWeight: 400,
    native: role('#070708', '#ffffff', '#a35be8', '#16121d', '#ffffff'),
    capWords: 3, heroSize: 210,
  },
  cristal: {
    name: 'Cristal', tone: 'escuro', pace: 'ritmo médio', tags: ['interface recriada', 'prints reais'],
    summary: 'A conversa vira interface: cada palavra-chave faz um elemento entrar exatamente quando é dita.',
    points: ['Alterna tela cheia com punch-in e tela dividida com card', 'Elemento ancorado na palavra', 'Conteúdo de tela verdadeiro'],
    use: 'Apresentar um produto, um método, uma oferta.',
    fonts: ['Space Grotesk', 'Inter'], heroStyle: 'normal', heroWeight: 500,
    native: role('#0c0a1d', '#f5f3ff', '#8f7bf0', '#1b1740', '#c7bcfb'),
    capWords: 3, heroSize: 130,
  },
  flash: {
    name: 'Flash', tone: 'misto', pace: 'ritmo médio', tags: ['recorte do apresentador', 'prints reais', 'logos oficiais'],
    summary: 'Uma palavra por vez em papel branco, e um cartão azul que se afasta com a imagem do que é dito.',
    points: ['Uma palavra por vez, o vídeo inteiro', 'Cartão azul que se afasta, sempre com imagem', 'Demonstração passo a passo em tela cheia'],
    use: 'Demonstrar uma ferramenta ou novidade passo a passo, com prova na tela e a pessoa nas viradas.',
    fonts: ['Inter Tight', 'Inter'], heroStyle: 'normal', heroWeight: 800,
    native: role('#ffffff', '#101010', '#1f3fe0', '#0b1680', '#eef0ff'),
    capWords: 1, heroSize: 170,
  },
};

const gf = (f) => `https://fonts.googleapis.com/css2?family=${f}&display=swap`;
const fs = (f) => `https://api.fontshare.com/v2/css?f[]=${f}&display=swap`;

// name, category, stylesheet
export const FONTS = [
  ['Switzer', 'sans', fs('switzer@400,500,700')],
  ['Satoshi', 'sans', fs('satoshi@400,500,700')],
  ['General Sans', 'sans', fs('general-sans@400,500,700')],
  ['Clash Display', 'display', fs('clash-display@500,700')],
  ['Cabinet Grotesk', 'sans', fs('cabinet-grotesk@500,800')],
  ['Sentient', 'serif', fs('sentient@400,700,400i')],
  ['Instrument Serif', 'serif', gf('Instrument+Serif:ital@0;1')],
  ['Inter', 'sans', gf('Inter:wght@400;500;700')],
  ['Inter Tight', 'sans', gf('Inter+Tight:wght@500;700;800')],
  ['Space Grotesk', 'sans', gf('Space+Grotesk:wght@400;500;700')],
  ['Bricolage Grotesque', 'display', gf('Bricolage+Grotesque:wght@500;800')],
  ['Anton', 'display', gf('Anton')],
  ['Erode', 'serif', fs('erode@400,700,400i')],
  ['Fraunces', 'serif', gf('Fraunces:ital,wght@0,500;1,500')],
  ['Caveat', 'manuscrita', gf('Caveat:wght@500;700')],
  ['Kalam', 'manuscrita', gf('Kalam:wght@400;700')],
  ['JetBrains Mono', 'mono', gf('JetBrains+Mono:wght@400;700')],
  ['Space Mono', 'mono', gf('Space+Mono:wght@400;700')],
];

export function loadFont(name, doc = document) {
  const font = FONTS.find((f) => f[0] === name);
  const id = 'font-' + name.replace(/\W/g, '');
  if (!font || doc.getElementById(id)) return;
  const link = doc.createElement('link');
  link.id = id; link.rel = 'stylesheet'; link.href = font[2];
  doc.head.append(link);
}

export const PALETTES = [
  ['Marigold', role('#f6f5f4', '#111111', '#0075de', '#02093a', '#f7c948'), 'Papel claro, azul âncora e marigold.'],
  ['Papel e azul', role('#ffffff', '#16181d', '#2f6fed', '#e9eef8', '#f0883e'), 'Grade de pontos, cards brancos, acento azul.'],
  ['Meia-noite violeta', role('#0d0b1e', '#f4f2ff', '#9a6bff', '#1c1838', '#6f6ae8'), 'O escuro do painel, com violeta elétrico.'],
  ['Grafite e lima', role('#17191c', '#f2f4f0', '#c8f04b', '#25292e', '#7fc4ef'), 'Tech, alto contraste.'],
  ['Areia e terracota', role('#f1e9db', '#2c2118', '#c05a35', '#e2d6c2', '#51703f'), 'Quente, artesanal.'],
  ['Oceano', role('#061a2e', '#eaf6ff', '#37b6e6', '#0d2c49', '#f0a14a'), 'Azul profundo com ciano.'],
  ['Creme e vinho', role('#f6efe3', '#2a1216', '#7a1f33', '#e9dfcf', '#d9a441'), 'Sofisticado, editorial.'],
  ['Floresta', role('#0f2118', '#eef6ec', '#6fd08c', '#1a3325', '#e8c766'), 'Verde escuro com menta.'],
  ['Pêssego', role('#fff0e6', '#2b1a14', '#ef7d57', '#ffe0cf', '#4a55d1'), 'Leve e próximo.'],
  ['Branco mínimo', role('#ffffff', '#0d0d0d', '#0d0d0d', '#f0f0f0', '#e0473c'), 'Só preto e branco, um toque de cor.'],
  ['Preto mínimo', role('#000000', '#ffffff', '#ffffff', '#1a1a1a', '#f2c230'), 'O máximo de contraste.'],
  ['Lavanda', role('#efeafc', '#1e1740', '#5b45d6', '#dfd7f7', '#e0689a'), 'Suave, com roxo firme.'],
].map(([name, colors, about]) => ({ name, colors, about }));

export const ROLE_NAMES = [['bg', 'fundo'], ['text', 'texto'], ['accent', 'destaque'], ['support', 'apoio'], ['accent2', 'acento 2']];

export const GRADES = {
  natural: { name: 'Natural', about: 'Só o ajuste aprovado: um toque de saturação e contraste. O rosto fica como é.', sat: 1.1, con: 1.05, bri: 0, r: 1, g: 1, b: 1 },
  quente: { name: 'Quente', about: 'Pele dourada, sombras levemente âmbar. Cara de fim de tarde.', sat: 1.1, con: 1.04, bri: .01, r: 1.08, g: 1, b: .88 },
  frio: { name: 'Frio', about: 'Sombras azuladas, branco limpo. Cara de estúdio e tecnologia.', sat: 1, con: 1.05, bri: 0, r: .92, g: 1, b: 1.1 },
  cinema: { name: 'Cinema', about: 'Tons verde-azulados e altas luzes quentes, contraste um pouco maior.', sat: .92, con: 1.14, bri: -.01, r: 1.03, g: .99, b: .96 },
  noturno: { name: 'Noturno', about: 'Mais escuro, menos saturado, azul nas sombras. Combina com estilos escuros.', sat: .82, con: 1.08, bri: -.07, r: .9, g: .95, b: 1.12 },
  pastel: { name: 'Pastel', about: 'Suave, claro, saturação baixa. Combina com paletas claras.', sat: .72, con: .9, bri: .05, r: 1.02, g: 1, b: 1.01 },
  pb: { name: 'Preto e branco', about: 'Sem cor, contraste um pouco maior. A identidade fica toda nos gráficos.', sat: 0, con: 1.14, bri: 0, r: 1, g: 1, b: 1, strong: true },
  vivo: { name: 'Vivo', about: 'Saturação alta e contraste. Passa do teto do rosto natural: pede aprovação com antes e depois.', sat: 1.5, con: 1.14, bri: 0, r: 1, g: 1, b: 1, strong: true },
};

// Blends a grade toward identity by intensity (0-100).
export function gradeParams(id, intensity = 60) {
  const g = GRADES[id] || GRADES.natural;
  const k = Math.max(0, Math.min(100, intensity)) / 100;
  const mix = (a, identity) => +(identity + (a - identity) * k).toFixed(4);
  return { sat: mix(g.sat, 1), con: mix(g.con, 1), bri: mix(g.bri, 0), r: mix(g.r, 1), g: mix(g.g, 1), b: mix(g.b, 1) };
}

export const gradeToFfmpeg = (p) =>
  `eq=saturation=${p.sat}:contrast=${p.con}:brightness=${p.bri},colorchannelmixer=rr=${p.r}:gg=${p.g}:bb=${p.b}`;

// Same math the ffmpeg chain applies, so a .cube export matches the render.
export function applyGrade(p, [r, g, b]) {
  const luma = .2126 * r + .7152 * g + .0722 * b;
  const out = [r, g, b].map((c, i) => {
    const sat = luma + (c - luma) * p.sat;
    const con = (sat - .5) * p.con + .5 + p.bri;
    return Math.max(0, Math.min(1, con * [p.r, p.g, p.b][i]));
  });
  return out;
}

export function buildCube(p, title = 'Agent Design OS', size = 33) {
  const lines = [`TITLE "${title.replace(/"/g, '')}"`, `LUT_3D_SIZE ${size}`];
  for (let b = 0; b < size; b++) for (let g = 0; g < size; g++) for (let r = 0; r < size; r++) {
    lines.push(applyGrade(p, [r, g, b].map((v) => v / (size - 1))).map((v) => v.toFixed(5)).join(' '));
  }
  return lines.join('\n') + '\n';
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4));
  return .2126 * r + .7152 * g + .0722 * b;
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return +((hi + .05) / (lo + .05)).toFixed(1);
}

// Pulls hex colors out of a DESIGN.md / tokens.json / CSS and fills the five roles by lightness.
export function colorsFromText(text) {
  const counts = {};
  for (const m of text.matchAll(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi)) {
    const hex = m[1].length === 3 ? '#' + [...m[1]].map((c) => c + c).join('') : '#' + m[1];
    counts[hex.toLowerCase()] = (counts[hex.toLowerCase()] || 0) + 1;
  }
  const found = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
  if (found.length < 2) return null;
  const byLight = [...found].sort((a, b) => luminance(b) - luminance(a));
  const bg = byLight[0], text_ = byLight[byLight.length - 1];
  const rest = found.filter((c) => c !== bg && c !== text_);
  return role(bg, text_, rest[0] || text_, rest[1] || bg, rest[2] || rest[0] || text_);
}

export function projectColors(p) {
  const c = p.colors || { mode: 'native' };
  if (c.mode === 'preset') return (PALETTES.find((x) => x.name === c.palette) || PALETTES[0]).colors;
  if ((c.mode === 'system' || c.mode === 'custom') && c.custom) return c.custom;
  return STYLES[p.style || 'aura'].native;
}

export function projectFonts(p) {
  const s = STYLES[p.style || 'aura'];
  return {
    hero: p.fonts?.hero || s.fonts[0], text: p.fonts?.text || s.fonts[1],
    heroStyle: p.fonts?.hero ? 'normal' : s.heroStyle, heroWeight: p.fonts?.hero ? 700 : s.heroWeight,
  };
}

// Splits timed speech segments into caption chunks, spreading words across each segment by length.
export function captionChunks(segments, perChunk = 3) {
  const chunks = [];
  for (const seg of segments || []) {
    const words = String(seg.text || '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) continue;
    const total = words.reduce((n, w) => n + w.length + 1, 0);
    const span = seg.end - seg.start;
    let cursor = seg.start;
    for (let i = 0; i < words.length; i += perChunk) {
      const group = words.slice(i, i + perChunk);
      const dur = span * group.reduce((n, w) => n + w.length + 1, 0) / total;
      chunks.push({ start: cursor, end: cursor + dur, words: group });
      cursor += dur;
    }
  }
  return chunks;
}

// The models Higgsfield documents in its public API reference.
export const HF_MODELS = {
  soul: {
    kind: 'image', label: 'Soul Standard', path: 'higgsfield-ai/soul/standard', maxImages: 4, resolutions: ['2K', '4K'],
    aspects: ['9:16', '16:9', '1:1', '4:5', '5:4', '4:3', '3:4', '3:2', '2:3', '21:9'],
  },
  'kling-pro': { kind: 'video', label: 'Kling 2.5 Turbo Pro', path: 'kling-video/v2.5-turbo/pro/text-to-video', imagePath: 'kling-video/v2.5-turbo/pro/image-to-video', durations: [5, 10] },
  'kling-standard': { kind: 'video', label: 'Kling 2.5 Turbo Standard (com imagem)', path: null, imagePath: 'kling-video/v2.5-turbo/standard/image-to-video', durations: [5, 10] },
  hailuo: { kind: 'video', label: 'Hailuo 2.3', path: 'minimax/hailuo-2.3/standard/text-to-video', imagePath: 'minimax/hailuo-2.3/standard/image-to-video', durations: [6, 10] },
};

export const MODEL_OPTIONS = [
  ['claude-opus-5-5', 'Opus 5.5 · recomendado'],
  ['claude-sonnet-5-5', 'Sonnet 5.5'],
  ['claude-haiku-5-5', 'Haiku 5.5'],
  ['claude-fable-5-1', 'Fable 5.1'],
];
export const EFFORT_OPTIONS = [['high', 'alto'], ['medium', 'médio'], ['low', 'baixo']];

export function newReel(name = 'Novo reel', from = {}) {
  return {
    id: 'r' + Date.now().toString(36), name, createdAt: Date.now(), step: 0, visited: [0],
    video: null, person: { name: '', handle: '' }, cut: true, audio: true, processed: null,
    style: 'aura', fonts: { hero: null, text: null }, colors: { mode: 'native', palette: 'Marigold', custom: null },
    grade: { id: 'natural', intensity: 60 },
    sound: { music: true, level: 'presente', track: null, sfx: true, density: 'medio' },
    refs: { links: [], files: [], reels: [] }, auto: false,
    plan: null, versions: [], finalVersion: null, messages: [], note: '',
    ...from,
  };
}
