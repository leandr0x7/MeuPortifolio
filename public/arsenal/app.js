const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Ordem dos tipos nos filtros. Tipos novos que não estiverem aqui aparecem no final.
const TYPE_ORDER = ['Hero', 'Landing page', 'Texto', 'Botões', 'Cards', 'Carrossel', 'Backgrounds', 'Scroll', 'Componentes', 'Dashboard', 'Formulários', 'Rodapé', 'Loaders', 'Cursor', 'Transições'];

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
  code: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg>',
};

const state = { type: 'Todos', niche: 'Todos', q: '' };
const grid = $('#grid');
const byId = Object.fromEntries(CATALOG.map(e => [e.id, e]));
const fullPrompt = e => `${e.prompt.trim()}\n\n${BASE_RULES}`;

const cache = {};
const getCode = id => cache[id] ??= fetch(`elements/${id}.html`)
  .then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
  .catch(err => { delete cache[id]; throw err; });

function toast(msg) {
  const t = $('#toast');
  (dlg.open ? dlg : document.body).append(t); // dentro do <dialog> aberto, senão fica atrás do top layer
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
  if (kind === 'prompt') return copy(fullPrompt(e), 'Prompt copiado ✦');
  try {
    const code = await getCode(e.id);
    if (kind === 'code') return copy(code, 'Código copiado');
    const a = Object.assign(document.createElement('a'), {
      href: URL.createObjectURL(new Blob([code], { type: 'text/html' })),
      download: `${e.id}.html`,
    });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Download iniciado');
  } catch {
    toast('Abra pelo iniciar.bat (servidor local) para pegar o código');
  }
}

/* ---------- filtros ---------- */
function count(key, val) {
  return val === 'Todos' ? CATALOG.length : CATALOG.filter(e => key === 'type' ? e.type === val : e.niches.includes(val)).length;
}

function renderFilters() {
  const all = new Set(CATALOG.map(e => e.type));
  const types = ['Todos', ...TYPE_ORDER.filter(t => all.has(t)), ...[...all].filter(t => !TYPE_ORDER.includes(t))];
  $('#types').innerHTML = types.map(t =>
    `<button aria-pressed="${t === state.type}" data-type="${t}">${t}<sup>${count('type', t)}</sup></button>`).join('');
  const niches = ['Todos', ...new Set(CATALOG.flatMap(e => e.niches))];
  $('#niches').innerHTML = niches.map(n =>
    `<button aria-pressed="${n === state.niche}" data-niche="${n}">${n}</button>`).join('');
}

function matches(e) {
  if (state.type !== 'Todos' && e.type !== state.type) return false;
  if (state.niche !== 'Todos' && !e.niches.includes(state.niche)) return false;
  return !state.q || norm([e.title, e.desc, e.type, e.level, ...e.niches, ...e.tech].join(' ')).includes(norm(state.q));
}

/* ---------- grid ---------- */
// Carrega o iframe só quando o card aparece e descarrega quando sai (economiza GPU com shaders/canvas).
const io = new IntersectionObserver(entries => entries.forEach(({ target: f, isIntersecting }) => {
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
        <iframe data-src="elements/${e.id}.html" tabindex="-1" aria-hidden="true" title="" loading="lazy"></iframe>
        <span class="badges">${e.free ? '<span class="badge free">Grátis</span>' : ''}<span class="badge">${e.level}</span></span>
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
  $('#info').textContent = `${list.length} de ${CATALOG.length} elementos`;
  grid.querySelectorAll('iframe').forEach(f => io.observe(f));
  fitThumbs();
}

$('#types').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  state.type = b.dataset.type; renderFilters(); render();
});
$('#niches').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  state.niche = b.dataset.niche; renderFilters(); render();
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
const dlg = $('#modal'), frame = $('#m-iframe');
let current = null, tab = 'study';

function setDevice(w) {
  frame.style.width = w;
  $('#devices').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.w === w));
}

function studyHTML(e) {
  return `<h4>Técnicas usadas</h4>
    <div class="tags">${e.tech.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
    <h4>Raio-X da animação</h4>
    <ol class="study">${e.study.map(([t, d]) => `<li><b>${esc(t)}</b><p>${d}</p></li>`).join('')}</ol>
    ${e.try ? `<div class="try"><b>Exercício</b><p>${e.try}</p></div>` : ''}`;
}

async function showTab(t) {
  tab = t;
  dlg.querySelectorAll('.m-tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t));
  const p = $('#m-panel'), e = current;
  p.scrollTop = 0;
  if (t === 'study') p.innerHTML = studyHTML(e);
  else if (t === 'prompt') p.innerHTML = `<pre>${esc(fullPrompt(e))}</pre>`;
  else {
    p.innerHTML = '<p class="muted">Carregando…</p>';
    try {
      const code = await getCode(e.id);
      if (current === e && tab === 'code') p.innerHTML = `<pre>${esc(code)}</pre>`;
    } catch {
      p.innerHTML = '<p class="muted">Rode pelo servidor local (iniciar.bat) para ver o código.</p>';
    }
  }
}

function open(id) {
  const e = byId[id]; if (!e) return;
  current = e;
  $('#m-crumb').textContent = `${e.type} / ${e.niches.join(' · ')}`;
  $('#m-title').textContent = e.title;
  $('#m-desc').textContent = e.desc;
  $('#m-tags').innerHTML = `<span class="tag lvl">${e.level}</span>` + (e.free ? '<span class="tag lvl">Grátis</span>' : '');
  frame.src = `elements/${e.id}.html`;
  $('#newtab').href = frame.src;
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
  frame.src = 'about:blank';
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
});
dlg.addEventListener('click', ev => { if (ev.target === dlg) dlg.close(); });
$('#close').addEventListener('click', () => dlg.close());
$('#replay').addEventListener('click', () => frame.contentWindow?.location.reload());
$('#devices').addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) setDevice(b.dataset.w); });
dlg.querySelector('.m-tabs').addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) showTab(b.dataset.tab); });
dlg.querySelector('.actions').addEventListener('click', ev => { const b = ev.target.closest('[data-act]'); if (b) act(b.dataset.act, current); });
addEventListener('hashchange', route);

/* ---------- start ---------- */
$('#count').textContent = CATALOG.length;
renderFilters();
render();
route();
