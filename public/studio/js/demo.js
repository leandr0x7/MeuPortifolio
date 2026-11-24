// Vitrine mode: answers the app's /api calls inside the browser, so the UI runs as static files.
// Only build-vitrine.js loads this file. The agent, renders and Higgsfield stay off here.
import { newReel } from './shared.js';

const LOCAL_ONLY = 'Na vitrine isso fica desligado. O agente, os renders e o Higgsfield rodam na versão local do Agent Design OS.';
const key = (k) => `ados-vitrine:${k}`;
const read = (k, fallback) => { try { return JSON.parse(localStorage.getItem(key(k))) ?? fallback; } catch { return fallback; } };
const write = (k, v) => { try { localStorage.setItem(key(k), JSON.stringify(v)); } catch {} };
const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const off = () => reply({ error: LOCAL_ONLY }, 503);

// Object URLs live only while the tab is open, which is enough to try the editor.
const kindOf = (file) => (file.type || '').split('/')[0] || 'arquivo';
const localFile = (file, name) => ({ name: name || file.name || 'arquivo', url: URL.createObjectURL(file), size: file.size, kind: kindOf(file), path: name || file.name });

function videoInfo(file) {
  return new Promise((resolve, reject) => {
    const v = document.createElement('video');
    v.preload = 'auto';
    v.muted = true;
    v.src = URL.createObjectURL(file);
    v.onerror = () => reject(new Error('O navegador não conseguiu abrir esse vídeo.'));
    v.onloadeddata = () => { v.currentTime = Math.min(1, v.duration / 2); };
    v.onseeked = () => {
      const w = 360, h = 640, scale = Math.max(w / v.videoWidth, h / v.videoHeight);
      const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
      c.getContext('2d').drawImage(v, (w - v.videoWidth * scale) / 2, (h - v.videoHeight * scale) / 2, v.videoWidth * scale, v.videoHeight * scale);
      resolve({
        video: { width: v.videoWidth, height: v.videoHeight, fps: '—', duration: +v.duration.toFixed(2), size: file.size, hasAudio: true, file: file.name, url: v.src },
        thumb: c.toDataURL('image/jpeg', .8),
      });
    };
  });
}

function reels() { return read('reels', []); }
function saveReels(list) { write('reels', list); }
const findReel = (id) => reels().find((r) => r.id === id);
function patchReel(id, patch) {
  const list = reels().map((r) => (r.id === id ? { ...r, ...patch, id } : r));
  saveReels(list);
  return list.find((r) => r.id === id);
}

const realFetch = window.fetch.bind(window);
window.fetch = async (input, init = {}) => {
  const url = new URL(typeof input === 'string' ? input : input.url, location.href);
  const at = url.pathname.indexOf('/api/');
  if (at < 0) return realFetch(input, init);
  const path = url.pathname.slice(at);
  const method = (init.method || 'GET').toUpperCase();
  const body = () => JSON.parse(init.body || '{}');
  let m;

  if (path === '/api/status') return reply({ claude: false, codex: false, ffmpeg: false, chrome: false, whisper: false, higgsfield: false, vitrine: true });
  if (path === '/api/usage') return reply({ claude: { available: false, percent: 0 }, codex: { available: false, percent: 0 } });
  if ((m = /^\/api\/store\/([a-z0-9-]+)$/.exec(path))) {
    if (method === 'PUT') { write(m[1], body()); return reply({ ok: true }); }
    return reply(read(m[1], null));
  }
  if ((m = /^\/api\/scope\/[\w-]+\/upload$/.exec(path))) return reply(localFile(init.body, url.searchParams.get('name')));
  if ((m = /^\/api\/scope\/[\w-]+\/write$/.exec(path))) {
    const { name, content } = body();
    return reply(localFile(new Blob([content], { type: 'text/html' }), name));
  }
  if (path === '/api/reels') {
    if (method === 'POST') {
      const { name, from } = body();
      const src = from && findReel(from);
      const p = newReel(name || 'Novo reel', src ? { style: src.style, fonts: src.fonts, colors: src.colors, grade: src.grade, sound: { ...src.sound, track: null }, cut: src.cut, audio: src.audio } : {});
      saveReels([p, ...reels()]);
      return reply(p);
    }
    return reply(reels());
  }
  if ((m = /^\/api\/reels\/([\w-]+)$/.exec(path))) {
    if (!findReel(m[1])) return reply({ error: 'Esse reel não existe mais.' }, 404);
    if (method === 'PATCH') return reply(patchReel(m[1], body()));
    if (method === 'DELETE') { saveReels(reels().filter((r) => r.id !== m[1])); return reply({ ok: true }); }
    return reply(findReel(m[1]));
  }
  if ((m = /^\/api\/reels\/([\w-]+)\/video$/.exec(path))) {
    try {
      const info = await videoInfo(init.body);
      const name = findReel(m[1]).name === 'Novo reel' ? init.body.name.replace(/\.\w+$/, '') : findReel(m[1]).name;
      return reply(patchReel(m[1], { ...info, name, processed: null, plan: null }));
    } catch (e) { return reply({ error: e.message }, 422); }
  }
  if ((m = /^\/api\/reels\/[\w-]+\/asset$/.exec(path))) return reply(localFile(init.body, url.searchParams.get('name')));
  if (/^\/api\/reels\/[\w-]+\/transcript$/.test(path)) return reply([]);
  return off();
};

function seed() {
  if (read('seeded', false)) return;
  write('seeded', true);
  write('profile', { name: 'Visitante' });
  write('inbox', [{ id: 'boas-vindas', text: 'Bem-vindo à vitrine do Agent Design OS. Explore as telas; o agente e os renders rodam na versão local.', link: '#reels', at: Date.now(), read: false }]);
  write('threads-studio-imagem', {
    folders: [],
    threads: [{
      id: 'exemplo-imagem', title: 'Thumbnail com notebook ao centro', at: Date.now(), folder: null,
      messages: [
        { id: 'm1', who: 'me', text: 'Quero uma thumbnail comigo no centro, atrás do notebook, com dois ícones 3D brilhando nos cantos de cima.', files: [] },
        { id: 'm2', who: 'agent', text: 'Enquadramento frontal do peito para cima, você centralizado atrás do notebook, dois ícones 3D com brilho neon nos cantos superiores e fundo de estúdio escuro com luzinhas quentes.', artifact: { prompt: 'Frontal medium shot of a creator centered behind a laptop, two glossy 3D app icons floating in the upper corners with neon rim glow (cool blue on the left, magenta on the right), dark studio background with blurred shelves and warm bokeh lights, colored edge light on hair and shoulders, subtle calm smile, no text, 16:9 thumbnail', summary: 'prompt escrito' } },
      ],
    }],
  });
  const page = (bg, fg, title, body) => `<section class="page" style="background:${bg};color:${fg}"><p class="k">Café Aurora</p><h1>${title}</h1><p class="b">${body}</p></section>`;
  write('threads-carousel', {
    folders: [],
    threads: [{
      id: 'exemplo-carrossel', title: 'Café Aurora · 3 páginas', at: Date.now(), folder: null,
      messages: [
        { id: 'c1', who: 'me', text: 'Carrossel de 3 páginas para a cafeteria Café Aurora: capa, o diferencial e o convite.', files: [] },
        {
          id: 'c2', who: 'agent', text: 'Três páginas: capa forte, o diferencial do grão e o convite para visitar.\nCrítica: leitura boa nas três, hierarquia clara, contraste alto.',
          artifact: {
            summary: 'carrossel gerado',
            html: `<!doctype html><html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,600;1,600&family=Inter:wght@400;600&display=swap"><style>.page{width:1080px;height:1350px;overflow:hidden;box-sizing:border-box;padding:120px 96px;display:flex;flex-direction:column;justify-content:flex-end;font-family:Inter,sans-serif}.page h1{font:600 120px/1 Fraunces,serif;margin:0 0 40px;letter-spacing:-.02em}.page .k{font-size:30px;letter-spacing:.2em;text-transform:uppercase;margin:0 0 auto;opacity:.7}.page .b{font-size:40px;line-height:1.4;margin:0;max-width:820px}</style></head><body style="margin:0">${page('#2b1a12', '#f6ecdf', 'Café bom começa na origem.', 'Grãos de uma única fazenda, torrados toda semana aqui na loja.')}${page('#f3e7d6', '#2b1a12', 'Torra fresca, todo sábado.', 'Você sente a diferença no primeiro gole: doce, sem amargor e sem pressa.')}${page('#c8693d', '#fff7ee', 'Pausa de verdade.', 'Rua das Flores, 120. Venha provar o café da semana.')}</body></html>`,
          },
        },
      ],
    }],
  });
}

function banner() {
  const bar = document.createElement('div');
  bar.className = 'vitrine-bar';
  bar.innerHTML = '<span><b>Vitrine.</b> As telas funcionam aqui; o agente, os renders e o Higgsfield rodam na versão local.</span><a href="/">← Portfólio</a>';
  document.querySelector('.main').prepend(bar);
  const style = document.createElement('style');
  style.textContent = '.vitrine-bar{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:7px 20px;font-size:11.5px;background:var(--violet-soft);border-bottom:1px solid var(--violet-line);color:var(--muted)}.vitrine-bar b{color:var(--text)}.vitrine-bar a{white-space:nowrap;text-decoration:underline}';
  document.head.append(style);
}

// Files sent in an earlier visit died with that tab: keep the choices, ask for the video again.
saveReels(reels().map((r) => (r.video?.url?.startsWith('blob:')
  ? { ...r, video: null, thumb: null, refs: { ...r.refs, files: [] }, sound: { ...r.sound, track: null } } : r)));
seed();
banner();
