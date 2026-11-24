// Helpers shared by every screen.
import { GRADES, MODEL_OPTIONS, EFFORT_OPTIONS, gradeParams } from './shared.js';

export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const uid = (prefix = 'x') => prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export async function api(path, { method = 'GET', body, raw } = {}) {
  const res = await fetch(path, {
    method,
    headers: raw ? {} : body !== undefined ? { 'Content-Type': 'application/json' } : {},
    body: raw ?? (body !== undefined ? JSON.stringify(body) : undefined),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error || `Falha ${res.status}`);
  return data;
}

export const store = {
  get: async (key, fallback) => (await api(`/api/store/${key}`)) ?? fallback,
  set: (key, value) => api(`/api/store/${key}`, { method: 'PUT', body: value }),
};

export function toast(text, isError = false) {
  const box = document.getElementById('toasts');
  const node = document.createElement('div');
  node.className = 'toast' + (isError ? ' err' : '');
  node.textContent = text;
  box.append(node);
  setTimeout(() => node.remove(), isError ? 7000 : 3500);
}
export const toastErr = (e) => toast(e.message || String(e), true);

// Streams a Claude Code run. Resolves with the final text; `signal` stops it.
export async function askAgent({ prompt, system, model, effort, scope, onText, signal }) {
  const res = await fetch('/api/agent', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, signal,
    body: JSON.stringify({ prompt, system, model, effort, scope }),
  });
  if (!res.ok) throw new Error((await res.json().catch(() => null))?.error || `Falha ${res.status}`);
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buf = '', final = null;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += value;
    const lines = buf.split('\n');
    buf = lines.pop();
    for (const line of lines) {
      if (!line.trim()) continue;
      const ev = JSON.parse(line);
      if (ev.t === 'text') onText?.(ev.v);
      if (ev.t === 'error') throw new Error(ev.v);
      if (ev.t === 'done') final = ev.text;
    }
  }
  if (final === null) throw new Error('O agente parou sem responder.');
  return final;
}

export function pollJob(job, onUpdate, ms = 800) {
  return new Promise((resolve, reject) => {
    const tick = async () => {
      try {
        const j = await api(`/api/jobs/${job.id}`);
        onUpdate?.(j);
        if (j.state === 'done') return resolve(j);
        if (j.state !== 'running') return reject(new Error(j.error || 'A tarefa parou.'));
        setTimeout(tick, ms);
      } catch (e) { reject(e); }
    };
    tick();
  });
}

export function modal(title, bodyHtml, { confirm = 'Salvar', onConfirm } = {}) {
  const dlg = document.createElement('dialog');
  dlg.className = 'modal';
  dlg.innerHTML = `<h2>${esc(title)}</h2><div class="stack">${bodyHtml}</div>
    <div class="modal-foot"><button class="btn ghost" data-x>Fechar</button>${onConfirm ? `<button class="btn" data-ok>${esc(confirm)}</button>` : ''}</div>`;
  document.body.append(dlg);
  dlg.querySelector('[data-x]').onclick = () => dlg.close();
  const ok = dlg.querySelector('[data-ok]');
  if (ok) ok.onclick = async () => {
    ok.disabled = true;
    try { if ((await onConfirm(dlg)) !== false) dlg.close(); } catch (e) { toastErr(e); }
    ok.disabled = false;
  };
  dlg.addEventListener('close', () => dlg.remove());
  dlg.showModal();
  return dlg;
}

// The key is only sent to the local server, which checks it and never returns it.
export function connectHiggsfield(onDone) {
  modal('Conectar o Higgsfield', `
    <p class="muted" style="font-size:12px">Crie a chave no <a href="https://console.higgsfield.ai" target="_blank" rel="noopener" style="text-decoration:underline">console do Higgsfield</a> e cole aqui. Ela fica só neste computador.</p>
    <label class="field">ID da chave<input class="input" id="hf-id" autocomplete="off"></label>
    <label class="field">Segredo<input class="input" id="hf-secret" type="password" autocomplete="off"></label>`, {
    confirm: 'Conectar',
    onConfirm: async (d) => {
      await api('/api/higgsfield/connect', { method: 'POST', body: { keyId: d.querySelector('#hf-id').value, secret: d.querySelector('#hf-secret').value } });
      toast('Higgsfield conectado.');
      onDone?.();
    },
  });
}

// Wires a button or box to a file picker and to drag and drop.
export function dropzone(node, { accept = '', multiple = false, onFiles }) {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = accept; input.multiple = multiple; input.hidden = true;
  node.after(input);
  const take = async (list) => {
    if (!list.length) return;
    try { await onFiles([...list]); } catch (e) { toastErr(e); }
  };
  node.addEventListener('click', () => input.click());
  input.addEventListener('change', () => { take(input.files); input.value = ''; });
  node.addEventListener('dragover', (e) => { e.preventDefault(); node.classList.add('over'); });
  node.addEventListener('dragleave', () => node.classList.remove('over'));
  node.addEventListener('drop', (e) => { e.preventDefault(); node.classList.remove('over'); take(e.dataTransfer.files); });
}

export const dropHtml = (title, sub, cls = '') => `<button type="button" class="drop ${cls}"><span class="drop-plus">+</span><b>${esc(title)}</b><small>${esc(sub)}</small></button>`;

export const modelSelect = (value) => `<span class="mini-select"><label>Modelo</label><select data-model>${MODEL_OPTIONS.map(([v, l]) => `<option value="${v}" ${v === value ? 'selected' : ''}>${l}</option>`).join('')}</select></span>`;
export const effortSelect = (value) => `<span class="mini-select"><label>Esforço</label><select data-effort>${EFFORT_OPTIONS.map(([v, l]) => `<option value="${v}" ${v === value ? 'selected' : ''}>${l}</option>`).join('')}</select></span>`;

export function downloadAll(files) {
  files.forEach((f, i) => setTimeout(() => {
    const a = document.createElement('a');
    a.href = f.url; a.download = f.name;
    document.body.append(a); a.click(); a.remove();
  }, i * 350));
}

export const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export const fmtSize = (b) => (b >= 1e9 ? (b / 1e9).toFixed(1) + ' GB' : (b / 1e6).toFixed(1).replace('.', ',') + ' MB');
export const fmtDate = (t) => new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
export const fmtClock = (t) => new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

// CSS filter with the same saturation, gains, contrast and brightness the render applies.
export function gradeCss(id, intensity) {
  const p = gradeParams(id, intensity);
  const fid = `grade-${id}-${intensity}`;
  const defs = document.getElementById('grade-defs');
  if (!document.getElementById(fid)) {
    const s = p.sat, l = [.2126, .7152, .0722];
    const row = (i, gain) => [0, 1, 2].map((j) => ((1 - s) * l[j] + (i === j ? s : 0)) * gain).join(' ') + ' 0 0';
    const matrix = `${row(0, p.r)} ${row(1, p.g)} ${row(2, p.b)} 0 0 0 1 0`;
    const ns = 'http://www.w3.org/2000/svg';
    const filter = document.createElementNS(ns, 'filter');
    filter.id = fid;
    filter.setAttribute('color-interpolation-filters', 'sRGB');
    const fe = document.createElementNS(ns, 'feColorMatrix');
    fe.setAttribute('type', 'matrix');
    fe.setAttribute('values', matrix);
    filter.append(fe);
    defs.append(filter);
  }
  return `url(#${fid}) contrast(${p.con}) brightness(${1 + p.bri})`;
}

export { GRADES };
