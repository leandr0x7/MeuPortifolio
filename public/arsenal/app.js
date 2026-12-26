const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Categorias do filtro e os tipos do catálogo em cada uma. Tipo novo que não estiver aqui cai em Componentes.
const CATEGORIAS = {
  'Páginas': ['Hero', 'Landing page', 'Rodapé'],
  'Componentes': ['Componentes', 'Cards', 'Botões', 'Carrossel', 'Dashboard', 'Formulários'],
  'Textos': ['Texto'],
  'Fundos': ['Backgrounds'],
  'Movimento': ['Scroll', 'Transições', 'Loaders', 'Cursor'],
};
const categoria = e => Object.keys(CATEGORIAS).find(c => CATEGORIAS[c].includes(e.type)) ?? 'Componentes';

// Anexado ao final de todo prompt copiado: garante o mesmo padrão técnico em qualquer IA.
const BASE_RULES = `REGRAS TÉCNICAS (obrigatórias)
- Entregue UM único arquivo HTML autocontido (HTML + <style> + <script>), sem frameworks e sem dependências além do Google Fonts.
- Coloque cores, fontes, durações e easings em variáveis CSS no :root para eu personalizar fácil.
- Anime apenas transform, opacity, filter e clip-path (60fps). Nada de animar top/left/margin.
- Respeite prefers-reduced-motion: com ele ativo, mostre o estado final sem movimento.
- Responsivo de 360px a 1920px, tipografia fluida com clamp(), sem scroll horizontal.
- HTML semântico, contraste AA, foco visível e textos alternativos/aria onde fizer sentido.
- Comente o código nas partes da animação explicando o que cada bloco faz.
- Use exatamente os textos, cores, fontes e tempos descritos acima.`;

const ICON = {
  spark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"/></svg>',
  lock: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  code: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg>',
};

const state = { cat: 'Todos', niche: 'Todos', q: '' };
const grid = $('#grid');
const byId = Object.fromEntries(CATALOG.map(e => [e.id, e]));
const fullPrompt = p => `${p.trim()}\n\n${BASE_RULES}`;

const cache = {};
const getCode = id => cache[id] ??= fetch(`elements/${id}.html`)
  .then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
  .catch(err => { delete cache[id]; throw err; });
// Grátis: já vem no catálogo. Pago: vem do banco, só para quem comprou (conta.js); null = sem acesso.
const getConteudo = async e => e.free
  ? { prompt: e.prompt, estudo: e.study, exercicio: e.try, codigo: await getCode(e.id) }
  : conteudoPago(e.id);

function toast(msg) {
  const t = $('#toast');
  (conta.open ? conta : dlg.open ? dlg : document.body).append(t); // dentro do <dialog> aberto, senão fica atrás do top layer
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 1800);
}

async function copy(text, msg) {
  try { await navigator.clipboard.writeText(text); }
  catch { // fallback: navegadores/contextos sem permissão de clipboard (ex.: http fora de localhost)
    const ta = Object.assign(document.createElement('textarea'), { value: text });
    ta.style.cssText = 'position:fixed;opacity:0';
    (dlg.open ? dlg : document.body).append(ta); // fora do <dialog> aberto o textarea fica inerte
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    if (!ok) return toast('Não foi possível copiar');
  }
  toast(msg);
}

async function act(kind, e) {
  try {
    const c = await getConteudo(e);
    if (!c) return;
    if (!e.free && current === e) liberar(e, c);
    if (kind === 'prompt') return copy(fullPrompt(c.prompt), 'Prompt copiado ✦');
    const code = c.codigo;
    if (kind === 'code') return copy(code, 'Código copiado');
    const a = Object.assign(document.createElement('a'), {
      href: URL.createObjectURL(new Blob([code], { type: 'text/html' })),
      download: `${e.id}.html`,
    });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Download iniciado');
  } catch {
    toast('Não consegui carregar agora. Tente de novo.');
  }
}

/* ---------- filtros ---------- */
function renderFilters() {
  $('#types').innerHTML = ['Todos', ...Object.keys(CATEGORIAS)].map(c =>
    `<button aria-pressed="${c === state.cat}" data-cat="${c}">${c}<sup>${CATALOG.filter(e => c === 'Todos' || categoria(e) === c).length}</sup></button>`).join('');
}

function matches(e) {
  if (state.cat !== 'Todos' && categoria(e) !== state.cat) return false;
  if (state.niche !== 'Todos' && !e.niches.includes(state.niche)) return false;
  return !state.q || norm([e.title, e.desc, e.type, e.level, ...e.niches, ...e.tech].join(' ')).includes(norm(state.q));
}

/* ---------- grid ---------- */
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Carrega o iframe só quando o card aparece e descarrega quando sai (economiza GPU com shaders/canvas).
const io = new IntersectionObserver(entries => entries.forEach(({ target: f, isIntersecting }) => {
  if (f.tagName === 'VIDEO') {
    if (isIntersecting && !f.src) f.src = f.dataset.src;
    if (isIntersecting && !calmo) f.play().catch(() => {}); else f.pause();
    return;
  }
  const want = isIntersecting ? f.dataset.src : 'about:blank';
  if (f.getAttribute('src') !== want && (isIntersecting || f.hasAttribute('src'))) f.src = want;
}), { rootMargin: '300px' });

function fitThumbs() {
  const t = grid.querySelector('.thumb');
  if (t) grid.style.setProperty('--s', t.clientWidth / 1280);
}
new ResizeObserver(fitThumbs).observe(grid);

function render() {
  const list = CATALOG.filter(matches);
  grid.innerHTML = list.map((e, i) => `
    <article class="card" data-id="${e.id}" style="--i:${i}">
      <button class="thumb" data-open aria-label="Abrir ${esc(e.title)}">
        ${e.free
          ? `<iframe data-src="elements/${e.id}.html" tabindex="-1" aria-hidden="true" title="" loading="lazy"></iframe>`
          : `<video data-src="previas/${e.id}.mp4#t=1.5" muted loop playsinline preload="metadata" aria-hidden="true"></video>`}
        <span class="badges">${e.free ? '<span class="badge free">Grátis</span>' : `<span class="badge">${ICON.lock} Exclusivo</span>`}<span class="badge">${e.level}</span></span>
      </button>
      <div class="card-foot">
        <div><h3 data-open>${esc(e.title)}</h3><p>${e.type} · ${e.niches.join(', ')}</p></div>
        <div class="card-acts">
          <button class="icon-btn" data-act="prompt" title="Copiar prompt" aria-label="Copiar prompt">${ICON.spark}</button>
          <button class="icon-btn" data-act="code" title="Copiar código" aria-label="Copiar código">${ICON.code}</button>
        </div>
      </div>
    </article>`).join('');
  $('#empty').hidden = list.length > 0;
  $('#info').textContent = `${list.length} de ${CATALOG.length} efeitos`;
  $('#limpar').hidden = state.cat === 'Todos' && state.niche === 'Todos' && !state.q;
  grid.querySelectorAll('iframe, video').forEach(f => io.observe(f));
  fitThumbs();
}

$('#types').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  state.cat = b.dataset.cat; render();
  $('#types').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
});
const nicho = $('#niches');
nicho.innerHTML = '<option value="Todos">Todos</option>' + [...new Set(CATALOG.flatMap(e => e.niches))].sort((a, b) => a.localeCompare(b, 'pt'))
  .map(n => `<option value="${esc(n)}">${esc(n)} (${CATALOG.filter(e => e.niches.includes(n)).length})</option>`).join('');
nicho.addEventListener('change', () => { state.niche = nicho.value; render(); });
$('#limpar').addEventListener('click', () => {
  Object.assign(state, { cat: 'Todos', niche: 'Todos', q: '' });
  $('#q').value = ''; nicho.value = 'Todos';
  renderFilters(); render();
});
$('#q').addEventListener('input', ev => { state.q = ev.target.value.trim(); render(); });
addEventListener('keydown', ev => {
  if (ev.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { ev.preventDefault(); $('#q').focus(); }
});

grid.addEventListener('click', ev => {
  const card = ev.target.closest('.card'); if (!card) return;
  const btn = ev.target.closest('[data-act]');
  if (btn) act(btn.dataset.act, byId[card.dataset.id]);
  else if (ev.target.closest('[data-open]')) location.hash = `el/${card.dataset.id}`;
});

/* ---------- modal ---------- */
const dlg = $('#modal'), frame = $('#m-iframe'), video = $('#m-video');
let current = null, tab = 'study';

function setDevice(w) {
  frame.style.width = w;
  $('#devices').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.w === w));
}

function studyHTML(e, c) {
  return `<h4>Técnicas usadas</h4>
    <div class="tags">${e.tech.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
    <h4>Raio-X da animação</h4>
    <ol class="study">${c.estudo.map(([t, d]) => `<li><b>${esc(t)}</b><p>${d}</p></li>`).join('')}</ol>
    ${c.exercicio ? `<div class="try"><b>Exercício</b><p>${c.exercicio}</p></div>` : ''}`;
}

async function showTab(t) {
  tab = t;
  dlg.querySelectorAll('.m-tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t));
  const p = $('#m-panel'), e = current;
  p.scrollTop = 0;
  if (!e.free && !liberado) {
    p.innerHTML = `<div class="tags">${e.tech.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      <div class="try"><b>Exclusivo do acesso vitalício</b><p>Libere o código pronto, o prompt e o estudo de todas as animações por ${PRECO}, uma vez só.</p>
      <button class="btn primary" data-desbloquear>Desbloquear</button></div>`;
    return;
  }
  p.innerHTML = '<p class="muted">Carregando…</p>';
  try {
    const c = await getConteudo(e);
    if (current !== e || tab !== t || !c) return;
    p.innerHTML = t === 'study' ? studyHTML(e, c) : `<pre>${esc(t === 'prompt' ? fullPrompt(c.prompt) : c.codigo)}</pre>`;
  } catch {
    p.innerHTML = '<p class="muted">Não consegui carregar agora. Tente de novo.</p>';
  }
}

// Quem comprou: troca o vídeo pela animação de verdade
let liberado = false;
function liberar(e, c) {
  if (liberado) return;
  liberado = true;
  video.pause();
  palco(false);
  frame.srcdoc = c.codigo;
  showTab(tab);
}
async function desbloquear(e) {
  try {
    const c = await getConteudo(e);
    if (c && current === e) liberar(e, c);
  } catch { toast('Não consegui carregar agora. Tente de novo.'); }
}
function palco(emVideo) {
  video.hidden = !emVideo;
  frame.hidden = $('#devices').hidden = $('#replay').hidden = emVideo;
  $('#newtab').hidden = !current.free;
}

function open(id) {
  const e = byId[id]; if (!e) return;
  current = e;
  liberado = false;
  $('#m-crumb').textContent = `${e.type} / ${e.niches.join(' · ')}`;
  $('#m-title').textContent = e.title;
  $('#m-desc').textContent = e.desc;
  $('#m-tags').innerHTML = `<span class="tag lvl">${e.level}</span>` + (e.free ? '<span class="tag lvl">Grátis</span>' : '');
  frame.removeAttribute('srcdoc');
  palco(!e.free);
  if (e.free) $('#newtab').href = frame.src = `elements/${e.id}.html`;
  else {
    frame.src = 'about:blank';
    video.src = `previas/${e.id}.mp4`;
    temAcesso().then(ok => { if (ok && current === e) desbloquear(e); });
  }
  setDevice('100%');
  showTab(tab);
  if (!dlg.open) dlg.showModal();
}

function route() {
  const m = location.hash.match(/^#el\/(.+)$/);
  if (m) open(decodeURIComponent(m[1]));
  else if (dlg.open) dlg.close();
}

dlg.addEventListener('close', () => {
  current = null;
  frame.removeAttribute('srcdoc');
  video.pause();
  frame.src = 'about:blank';
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
});
dlg.addEventListener('click', ev => { if (ev.target === dlg) dlg.close(); });
$('#close').addEventListener('click', () => dlg.close());
$('#replay').addEventListener('click', () => {
  if (frame.hasAttribute('srcdoc')) frame.srcdoc = frame.srcdoc; // reatribuir recarrega
  else frame.contentWindow?.location.reload();
});
$('#m-panel').addEventListener('click', ev => { if (ev.target.closest('[data-desbloquear]')) desbloquear(current); });
$('#devices').addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) setDevice(b.dataset.w); });
dlg.querySelector('.m-tabs').addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) showTab(b.dataset.tab); });
dlg.querySelector('.actions').addEventListener('click', ev => { const b = ev.target.closest('[data-act]'); if (b) act(b.dataset.act, current); });
addEventListener('hashchange', route);

/* ---------- start ---------- */
$('#count').textContent = CATALOG.length;
renderFilters();
render();
addEventListener('DOMContentLoaded', route); // depois do conta.js, sem esperar as prévias baixarem
