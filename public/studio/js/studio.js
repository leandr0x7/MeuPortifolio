// Studio: image and video prompts, websites, carousels, decks, motion and LUTs.
import { api, askAgent, connectHiggsfield, downloadAll, dropHtml, dropzone, effortSelect, esc, modal, modelSelect, toast, toastErr } from './core.js';
import { FONTS, GRADES, HF_MODELS, applyGrade, buildCube, gradeParams, loadFont } from './shared.js';
import { mountThreads } from './workspace.js';
import { exportDocument, saveDocument, splitHtml } from './pages.js';
import { artifactCarousel } from './carousel.js';
import { INSPIRATIONS, MOTION_STYLES, injectMotionCss } from './motion-styles.js';

const TABS = ['Imagem', 'Vídeo', 'Website', 'Carrossel', 'Apresentação', 'Motion', 'LUT'];

const promptSystem = (kind) => `Você dirige criação de ${kind} para conteúdo de redes sociais, em português do Brasil.
Se a pessoa enviar referências, leia os arquivos antes de responder. Explique em poucas linhas o que a referência ensina: enquadramento, luz, composição.
Depois entregue o prompt final, em inglês, num único bloco \`\`\`prompt pronto para colar no gerador. Não invente detalhes que a pessoa não pediu sem avisar.`;

const WEB_SYSTEM = `Você cria sites de uma página em português do Brasil.
Responda com uma frase curta e um único bloco \`\`\`html com o documento completo, CSS e JS na mesma página, responsivo até celular, sem dados inventados.`;

const DECK_SYSTEM = `Você cria apresentações em português do Brasil.
Responda com uma frase curta e um único bloco \`\`\`html com um documento completo: cada slide é <section class="page"> com exatamente 1920×1080 px e overflow hidden, CSS numa tag <style> no <head>, sem JavaScript, fontes só do Google Fonts ou Fontshare. Uma ideia por slide, nada de dados inventados.`;

const CAROUSEL_SYSTEM = `Você cria carrosséis em português do Brasil. Responda com uma frase curta e um único bloco \`\`\`html com um documento completo: cada página é <section class="page"> com exatamente 1080×1350 px e overflow hidden, CSS numa tag <style> no <head>, sem JavaScript.`;

const motionSystem = (duration, ratio) => `Você cria peças de motion graphics em HTML, CSS e JavaScript puro.
Responda com uma frase curta e um único bloco \`\`\`html com um documento completo. Regras obrigatórias:
- a peça tem ${duration} segundos e tela de ${ratio}, com html e body sem margem, overflow hidden;
- defina window.seek = (t) => {...}: desenha o quadro exato do segundo t usando só t. Sem Date, sem Math.random sem semente, sem setTimeout, sem requestAnimationFrame para o tempo e sem animação CSS;
- no fim do script, adicione um laço que só roda na prévia: if (!navigator.webdriver) { const t0 = performance.now(); (function loop(){ window.seek(((performance.now()-t0)/1000) % ${duration}); requestAnimationFrame(loop); })(); }
- chame window.seek(0) ao carregar. Nada de bibliotecas externas; fontes só do Google Fonts ou Fontshare.`;

const parseHtml = (text) => {
  const { text: rest, html } = splitHtml(text);
  return html ? { text: rest, artifact: { html, summary: 'peça gerada' } } : { text };
};

function parsePrompt(text) {
  const m = /```prompt\s*([\s\S]*?)```/i.exec(text);
  return m ? { text: text.replace(m[0], '').trim(), artifact: { prompt: m[1].trim(), summary: 'prompt escrito' } } : { text };
}

const GEN_LABEL = { queued: 'Na fila do Higgsfield', in_progress: 'O Higgsfield está gerando' };

// One generation: follows it on the server, so leaving the screen loses nothing.
function paintGeneration(node, id) {
  const tick = async () => {
    if (!node.isConnected) return;
    let g;
    try { g = await api(`/api/higgsfield/generations/${id}`); } catch (e) { node.innerHTML = `<p class="faint" style="font-size:11px">${esc(e.message)}</p>`; return; }
    if (GEN_LABEL[g.state]) {
      node.innerHTML = `<div class="job-bar"><div class="row"><span>${GEN_LABEL[g.state]}…</span>${g.state === 'queued' ? '<button class="btn ghost sm" data-cancel>Cancelar</button>' : ''}</div><div class="progress"><i style="width:${g.state === 'queued' ? 15 : 55}%"></i></div></div>`;
      const cancel = node.querySelector('[data-cancel]');
      if (cancel) cancel.onclick = () => api(`/api/higgsfield/generations/${id}/cancel`, { method: 'POST' }).catch(toastErr);
      setTimeout(tick, 3000);
      return;
    }
    if (g.state === 'completed') {
      node.innerHTML = `<div class="hf-results">${g.files.map((f) => `<figure>${f.kind === 'video' ? `<video src="${esc(f.url)}" controls playsinline preload="metadata"></video>` : `<img src="${esc(f.url)}" alt="Imagem gerada pelo Higgsfield">`}<a class="btn ghost sm" href="${esc(f.url)}" download="${esc(f.name)}">Baixar</a></figure>`).join('')}</div>${g.files.some((f) => f.remote) ? '<p class="faint" style="font-size:10.5px">Não consegui salvar uma cópia neste computador. Baixe em até 7 dias, depois o Higgsfield apaga.</p>' : ''}`;
      return;
    }
    node.innerHTML = `<p class="muted" style="font-size:11px">${g.state === 'canceled' ? 'Geração cancelada. O valor reservado volta para o seu saldo.' : esc(g.error)}</p>`;
  };
  tick();
}

function artifactPrompt(host, msg, thread, save, kind) {
  const genKind = kind === 'vídeo' ? 'video' : 'image';
  const models = Object.entries(HF_MODELS).filter(([, m]) => m.kind === genKind);
  const images = thread.messages.flatMap((m) => m.files || []).filter((f) => f.kind === 'image');
  const art = msg.artifact;
  art.generations ||= [];
  host.innerHTML = `<div class="artifact"><div class="artifact-head"><span>Prompt de ${kind}</span><span class="grow"></span><button class="btn ghost sm" data-copy>Copiar prompt</button></div>
    <pre>${esc(art.prompt)}</pre>
    <div class="hf-bar">
      <span class="mini-select"><label>Modelo</label><select data-hf="model">${models.map(([id, m]) => `<option value="${id}">${esc(m.label)}</option>`).join('')}</select></span>
      <span data-hf-opts style="display:contents"></span>
      <span class="grow"></span>
      <button class="btn" data-gen>Gerar no Higgsfield</button>
    </div>
    <div data-gens style="display:grid;gap:8px;padding:0 10px 10px"></div></div>`;
  const select = (name, label, options, value) => `<span class="mini-select"><label>${label}</label><select data-hf="${name}">${options.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(value) ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></span>`;
  const paintOpts = () => {
    const m = HF_MODELS[host.querySelector('[data-hf="model"]').value];
    const start = [['', 'sem imagem'], ...images.map((f) => [f.name, f.name])];
    host.querySelector('[data-hf-opts]').innerHTML = m.kind === 'image'
      ? select('aspect', 'Tela', m.aspects.map((a) => [a, a]), '9:16') + select('resolution', 'Qualidade', m.resolutions.map((r) => [r, r]), m.resolutions[0]) + select('numImages', 'Quantas', [1, 2, 3, 4].map((n) => [n, n]), 1)
      : select('duration', 'Duração', m.durations.map((d) => [d, `${d} s`]), m.durations[0]) + select('imageFile', 'Imagem inicial', start, images[0]?.name || '');
  };
  paintOpts();
  host.querySelector('[data-hf="model"]').onchange = paintOpts;
  const addGen = (id) => {
    const node = document.createElement('div');
    host.querySelector('[data-gens]').append(node);
    paintGeneration(node, id);
  };
  art.generations.forEach(addGen);
  host.querySelector('[data-copy]').onclick = async () => {
    await navigator.clipboard.writeText(art.prompt);
    toast('Prompt copiado.');
  };
  host.querySelector('[data-gen]').onclick = async (e) => {
    const btn = e.currentTarget;
    try {
      if (!(await api('/api/status')).higgsfield) return connectHiggsfield(() => toast('Agora clique em Gerar no Higgsfield de novo.'));
      const choice = { prompt: art.prompt, scope: thread.id };
      host.querySelectorAll('[data-hf]').forEach((n) => { choice[n.dataset.hf] = n.value; });
      btn.disabled = true;
      const usd = await api('/api/higgsfield/estimate', { method: 'POST', body: choice }).then((r) => r.usd).catch((err) => {
        if (/recusou a chave|Conecte o Higgsfield|Saldo/.test(err.message)) throw err;
        return null;
      });
      btn.disabled = false;
      modal('Gerar no Higgsfield?', `<p class="muted" style="font-size:12.5px">${usd ? `Custo estimado: <b>US$ ${esc(usd)}</b>, tirado do saldo da sua conta.` : 'Não consegui estimar o custo desse modelo. A geração usa o saldo da sua conta.'} Se falhar ou for recusada na moderação, não há cobrança.</p>${choice.imageFile ? `<p class="muted" style="font-size:12px">A imagem ${esc(choice.imageFile)} será enviada ao Higgsfield.</p>` : ''}`, {
        confirm: 'Gerar',
        onConfirm: async () => {
          const gen = await api('/api/higgsfield/generate', { method: 'POST', body: choice });
          art.generations.push(gen.id);
          await save();
          addGen(gen.id);
        },
      });
    } catch (err) { btn.disabled = false; toastErr(err); }
    return undefined;
  };
}

function artifactSite(host, msg, thread) {
  host.innerHTML = `<div class="artifact"><div class="artifact-head"><span>Website</span><span class="grow"></span><button class="btn ghost sm" data-w="390">Celular</button><button class="btn ghost sm" data-w="100%">Computador</button><button class="btn sm" data-dl>Baixar HTML</button></div><iframe sandbox="allow-scripts" title="Prévia do site"></iframe></div>`;
  const frame = host.querySelector('iframe');
  frame.srcdoc = msg.artifact.html;
  host.querySelectorAll('[data-w]').forEach((b) => { b.onclick = () => { frame.style.width = /%/.test(b.dataset.w) ? b.dataset.w : b.dataset.w + 'px'; frame.style.margin = '0 auto'; }; });
  host.querySelector('[data-dl]').onclick = async () => {
    const f = await saveDocument(thread.id, `site-${msg.id}.html`, msg.artifact.html);
    downloadAll([f]);
  };
}

function artifactMotion(host, msg, thread) {
  const { w, h, duration } = msg.artifact;
  const scale = Math.min(640 / w, 360 / h);
  host.innerHTML = `<div class="artifact"><div class="artifact-head"><span>Motion · ${w}×${h} · ${duration} s</span><span class="grow"></span><button class="btn ghost sm" data-html>Baixar HTML</button><button class="btn sm" data-mp4>Exportar MP4</button></div>
    <div style="display:grid;place-items:center;padding:12px;background:#000"><div style="width:${w * scale}px;height:${h * scale}px;overflow:hidden;position:relative"><iframe sandbox="allow-scripts" title="Prévia do motion" style="width:${w}px;height:${h}px;transform:scale(${scale});transform-origin:0 0;position:absolute;left:0;top:0;border:0"></iframe></div></div></div>`;
  host.querySelector('iframe').srcdoc = msg.artifact.html;
  const file = () => saveDocument(thread.id, `motion-${msg.id}.html`, msg.artifact.html);
  host.querySelector('[data-html]').onclick = async () => downloadAll([await file()]);
  host.querySelector('[data-mp4]').onclick = async (e) => {
    const { url } = await file();
    exportDocument({ url, kind: 'mp4', w, h, duration }, e.target);
  };
}

async function mountMotion(body) {
  injectMotionCss();
  FONTS.forEach(([name, , ]) => { if (['Caveat', 'Space Mono', 'Anton', 'Inter Tight', 'Instrument Serif'].includes(name)) loadFont(name); });
  let chosen = null, lib = 'estilos', family = '', query = '', duration = 5, enhance = true, model = 'claude-opus-5-5', effort = 'high', ratio = '1080x1920';
  const families = [...new Set(MOTION_STYLES.map((s) => s.family))];

  body.innerHTML = `<section class="motion-hero">
      <canvas id="sky" aria-hidden="true"></canvas>
      <span class="chip" style="color:#ddd;border-color:#3a3a44"><span style="color:#a862e8">●</span>Biblioteca de motion · ${MOTION_STYLES.length} estilos vivos</span>
      <h1>Motion em<br>infinitos <span>estilos</span></h1>
      <div class="motion-composer">
        <textarea id="idea" placeholder="Descreva a ideia. Escolha um estilo abaixo e diga o que deve aparecer." aria-label="Ideia do motion"></textarea>
        <div class="composer-foot">
          <input id="dur" type="range" min="2" max="30" value="${duration}" aria-label="Duração em segundos"><output id="dur-out" class="mono" style="font-size:10px">${duration}s</output>
          <button class="switch" id="enhance" role="switch" aria-checked="true" aria-label="Aprimorar o pedido antes de criar"><i></i></button><span style="font-size:11px">Aprimorar</span>
          <span class="mini-select"><label>Tela</label><select id="ratio"><option value="1080x1920">9:16</option><option value="1920x1080">16:9</option><option value="1080x1080">1:1</option></select></span>
          ${modelSelect(model)}${effortSelect(effort)}
          <span class="grow"></span>
          <button class="btn white" id="go">Criar motion</button>
        </div>
      </div>
      <div class="motion-steps"><span><b>1</b>Escolha um estilo</span><span><b>2</b>Descreva a ideia</span><span><b>3</b>Crie e exporte em MP4</span></div>
    </section>
    <div id="result"></div>
    <div class="lib-tools">
      <div class="tabs" style="border:0"><button class="tab on" data-lib="estilos">Estilos <small>${MOTION_STYLES.length}</small></button><button class="tab" data-lib="inspiracao">Inspiração <small>${INSPIRATIONS.length}</small></button></div>
      <div class="row"><select class="select" id="fam" style="width:170px" aria-label="Família"><option value="">Todas as famílias</option>${families.map((f) => `<option>${f}</option>`).join('')}</select><input class="input" id="q" placeholder="Buscar estilo" style="width:150px" aria-label="Buscar estilo"></div>
    </div>
    <div id="grid"></div>`;

  // Starfield behind the headline.
  const sky = body.querySelector('#sky');
  const stars = Array.from({ length: 70 }, (_, i) => [(i * 137.5) % 100, (i * 53.3) % 100, (i % 4) * .5 + .5]);
  const ctx = sky.getContext('2d');
  let rafId = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const draw = (now) => {
    if (!sky.isConnected) return;
    sky.width = sky.clientWidth;
    sky.height = sky.clientHeight;
    for (const [x, y, r] of stars) {
      ctx.globalAlpha = .35 + .4 * Math.sin(now / 900 + x);
      ctx.fillStyle = '#fff';
      ctx.fillRect((x / 100) * sky.width, ((y / 100 * sky.height + now / 90 * r) % sky.height), r * 1.6, r * 1.6);
    }
    if (!reduced) rafId = requestAnimationFrame(draw);
  };
  rafId = requestAnimationFrame(draw);

  const paintGrid = () => {
    const grid = body.querySelector('#grid');
    if (lib === 'inspiracao') {
      grid.innerHTML = `<div class="stack">${INSPIRATIONS.map((t, i) => `<button class="option" data-ins="${i}"><b>${esc(t)}</b></button>`).join('')}</div>`;
      grid.querySelectorAll('[data-ins]').forEach((b) => { b.onclick = () => { body.querySelector('#idea').value = INSPIRATIONS[+b.dataset.ins]; body.querySelector('#idea').focus(); }; });
      return;
    }
    const list = MOTION_STYLES.filter((s) => (!family || s.family === family) && (!query || `${s.name} ${s.about}`.toLowerCase().includes(query)));
    grid.innerHTML = list.length ? `<div class="motion-grid">${list.map((s) => `<button class="motion-card ${chosen === s.id ? 'on' : ''}" data-style="${s.id}" aria-pressed="${chosen === s.id}"><div class="motion-stage">${s.html}</div><div class="motion-info"><div><span>${esc(s.name)}${s.featured ? ' <span class="chip" style="height:15px;font-size:8.5px;color:#ef6a5f;border-color:rgba(239,106,95,.5)">Destaque</span>' : ''}</span><small>${String(s.id).padStart(3, '0')}</small></div><p>${esc(s.about)}</p></div></button>`).join('')}</div>` : '<div class="empty">Nenhum estilo com esse nome.</div>';
    grid.querySelectorAll('[data-style]').forEach((b) => { b.onclick = () => { chosen = +b.dataset.style === chosen ? null : +b.dataset.style; paintGrid(); }; });
  };
  paintGrid();

  body.querySelectorAll('[data-lib]').forEach((b) => { b.onclick = () => { lib = b.dataset.lib; body.querySelectorAll('[data-lib]').forEach((x) => x.classList.toggle('on', x === b)); paintGrid(); }; });
  body.querySelector('#fam').onchange = (e) => { family = e.target.value; paintGrid(); };
  body.querySelector('#q').oninput = (e) => { query = e.target.value.toLowerCase(); paintGrid(); };
  body.querySelector('#dur').oninput = (e) => { duration = +e.target.value; body.querySelector('#dur-out').textContent = duration + 's'; };
  body.querySelector('#enhance').onclick = (e) => { enhance = !enhance; e.currentTarget.setAttribute('aria-checked', enhance); };
  body.querySelector('#ratio').onchange = (e) => { ratio = e.target.value; };
  body.querySelector('[data-model]').onchange = (e) => { model = e.target.value; };
  body.querySelector('[data-effort]').onchange = (e) => { effort = e.target.value; };

  let abort = null;
  body.querySelector('#go').onclick = async (e) => {
    const btn = e.currentTarget;
    if (abort) { abort.abort(); return; }
    const idea = body.querySelector('#idea').value.trim();
    if (!idea) return toast('Descreva a ideia primeiro.', true);
    const style = MOTION_STYLES.find((s) => s.id === chosen);
    const [w, h] = ratio.split('x').map(Number);
    abort = new AbortController();
    btn.textContent = 'Parar';
    const result = body.querySelector('#result');
    result.innerHTML = '<div class="job-bar" style="margin-top:14px"><span>O agente está criando a peça…</span><div class="progress"><i style="width:40%"></i></div></div>';
    try {
      const prompt = [style && `Estilo: ${style.name}, direção: ${style.dir}.`, `Ideia: ${idea}`, enhance && 'Aprimore o pedido: resolva o ritmo, a hierarquia e os detalhes que a pessoa não mencionou, sem mudar a ideia.'].filter(Boolean).join('\n');
      const text = await askAgent({ prompt, system: motionSystem(duration, `${w}×${h} px`), model, effort, signal: abort.signal });
      const { html, text: note } = splitHtml(text);
      if (!html) throw new Error('O agente não devolveu a peça. Tente de novo.');
      result.innerHTML = `<p class="muted" style="margin:14px 0 8px;font-size:12px">${esc(note)}</p><div data-a></div>`;
      artifactMotion(result.querySelector('[data-a]'), { id: Date.now().toString(36), artifact: { html, w, h, duration } }, { id: 'motion' });
    } catch (err) {
      result.innerHTML = '';
      if (err.name !== 'AbortError') toastErr(err);
    }
    abort = null;
    btn.textContent = 'Criar motion';
  };
  return () => cancelAnimationFrame(rafId);
}

function mountLut(body) {
  let params = { sat: 1.1, con: 1.05, bri: 0, r: 1, g: 1, b: 1 }, image = null, name = 'Meu LUT';
  const sliders = [['sat', 'Saturação', 0, 2], ['con', 'Contraste', .5, 1.6], ['bri', 'Brilho', -.3, .3], ['r', 'Vermelho', .6, 1.4], ['g', 'Verde', .6, 1.4], ['b', 'Azul', .6, 1.4]];
  body.innerHTML = `<p class="page-sub">Monte a cor, veja na sua imagem e exporte um arquivo .cube para usar no Premiere, DaVinci, CapCut ou Final Cut.</p>
    <div class="lut-grid">
      <div class="lut-preview" id="preview"><canvas id="c" hidden></canvas><div id="up" style="padding:30px">${dropHtml('Arraste uma imagem para testar', 'png, jpg ou um quadro do seu vídeo')}</div></div>
      <aside class="card panel">
        <p class="panel-eyebrow" style="margin-bottom:8px">Ponto de partida</p>
        <div class="grid-2">${Object.entries(GRADES).map(([id, g]) => `<button class="option" data-g="${id}"><b>${g.name}</b></button>`).join('')}</div>
        <p class="panel-eyebrow" style="margin:14px 0 6px">Ajuste fino</p>
        <div class="stack">${sliders.map(([k, label, min, max]) => `<label class="field">${label}<input type="range" data-k="${k}" min="${min}" max="${max}" step=".01" value="${params[k]}" style="accent-color:var(--violet-2)"></label>`).join('')}</div>
        <label class="field" style="margin-top:12px">Nome<input class="input" id="lut-name" value="${name}"></label>
        <button class="btn" id="dl" style="margin-top:12px;width:100%">Baixar .cube</button>
      </aside>
    </div>`;
  const canvas = body.querySelector('#c');
  const paint = () => {
    if (!image) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const scale = Math.min(1, 900 / image.width);
    canvas.width = image.width * scale;
    canvas.height = image.height * scale;
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const px = ctx.getImageData(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < px.data.length; i += 4) {
      const out = applyGrade(params, [px.data[i] / 255, px.data[i + 1] / 255, px.data[i + 2] / 255]);
      px.data[i] = out[0] * 255; px.data[i + 1] = out[1] * 255; px.data[i + 2] = out[2] * 255;
    }
    ctx.putImageData(px, 0, 0);
  };
  dropzone(body.querySelector('#up .drop'), {
    accept: 'image/*',
    onFiles: async ([f]) => {
      image = await createImageBitmap(f);
      canvas.hidden = false;
      body.querySelector('#up').hidden = true;
      paint();
    },
  });
  const syncSliders = () => body.querySelectorAll('[data-k]').forEach((n) => { n.value = params[n.dataset.k]; });
  body.querySelectorAll('[data-g]').forEach((b) => { b.onclick = () => { params = gradeParams(b.dataset.g, 100); syncSliders(); paint(); }; });
  body.querySelectorAll('[data-k]').forEach((n) => { n.oninput = () => { params = { ...params, [n.dataset.k]: +n.value }; paint(); }; });
  body.querySelector('#lut-name').oninput = (e) => { name = e.target.value; };
  body.querySelector('#dl').onclick = () => {
    const url = URL.createObjectURL(new Blob([buildCube(params, name)], { type: 'text/plain' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(name || 'lut').replace(/[^\p{L}\p{N} _-]/gu, '')}.cube`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    toast('LUT baixado.');
  };
}

export async function mountStudio(view) {
  let tab = 0, stopTab = null;
  view.innerHTML = `<div class="page wide">
    <div class="dots"><i></i><i></i><i></i></div>
    <h1 class="page-title">Studio</h1>
    <p class="page-sub">Converse com o agente: ele estuda suas referências, escreve o prompt e você gera no Higgsfield daqui mesmo.</p>
    <nav class="tabs" id="tabs" style="margin-top:18px" aria-label="Tipos de criação">${TABS.map((t, i) => `<button class="tab" data-tab="${i}"><small>${String(i + 1).padStart(2, '0')}</small>${t}</button>`).join('')}</nav>
    <div id="tab-body" style="margin-top:14px"></div></div>`;
  const body = view.querySelector('#tab-body');

  async function paintTab() {
    stopTab?.();
    stopTab = null;
    view.querySelectorAll('.tab').forEach((b) => b.classList.toggle('on', +b.dataset.tab === tab));
    body.innerHTML = '';
    const threads = (opts) => mountThreads(body, { hint: 'Sem projeto: tudo fica nesta conversa. Crie um projeto à esquerda para agrupar.', ...opts });
    if (tab === 0) await threads({ key: 'studio-imagem', title: 'Nova imagem', placeholder: 'Quero uma thumbnail neste estilo… Anexe a referência no +', system: promptSystem('imagens'), parse: parsePrompt, artifact: (h, m, t, s) => artifactPrompt(h, m, t, s, 'imagem') });
    if (tab === 1) await threads({ key: 'studio-video', title: 'Novo vídeo', placeholder: 'Descreva o plano, o movimento de câmera e a duração…', system: promptSystem('vídeos'), parse: parsePrompt, artifact: (h, m, t, s) => artifactPrompt(h, m, t, s, 'vídeo') });
    if (tab === 2) await threads({ key: 'studio-website', title: 'Novo site', placeholder: 'Descreva o site: para quem é, o que precisa ter…', system: WEB_SYSTEM, parse: parseHtml, artifact: artifactSite });
    if (tab === 3) await threads({ key: 'carousel', title: 'Novo carrossel', placeholder: 'Descreva seu carrossel…', system: CAROUSEL_SYSTEM, parse: parseHtml, artifact: artifactCarousel });
    if (tab === 4) await threads({ key: 'studio-deck', title: 'Nova apresentação', placeholder: 'Sobre o que é a apresentação, para quem e quantos slides?', system: DECK_SYSTEM, parse: parseHtml, artifact: (h, m, t, s) => artifactCarousel(h, m, t, s, { w: 1920, h: 1080, label: 'Apresentacao', animate: false }) });
    if (tab === 5) stopTab = await mountMotion(body);
    if (tab === 6) mountLut(body);
  }

  view.querySelector('#tabs').onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    tab = +b.dataset.tab;
    paintTab().catch(toastErr);
  };
  await paintTab();
  return () => stopTab?.();
}
