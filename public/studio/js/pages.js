// Multi-page documents (carousels and decks): agent reply parsing, preview and export.
import { api, downloadAll, esc, pollJob, toast, toastErr } from './core.js';

// Takes the first ```html block out of a reply.
export function splitHtml(text) {
  const m = /```html\s*([\s\S]*?)```/i.exec(text);
  if (!m) return { text, html: null };
  return { text: text.replace(m[0], '').trim(), html: m[1].trim() };
}

export function pagesFrom(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const head = [...doc.head.querySelectorAll('style,link[rel=stylesheet]')].map((n) => n.outerHTML).join('');
  const pages = [...doc.querySelectorAll('.page')].map((n) => n.outerHTML);
  return { head, pages: pages.length ? pages : [doc.body.innerHTML] };
}

// Pages render in iframes with an empty sandbox: no scripts, no access to this app.
export function pageFrame(head, page, w, h, displayW) {
  const scale = displayW / w;
  const doc = `<!doctype html><meta charset="utf-8">${head}<style>html,body{margin:0;background:#fff;width:${w}px;height:${h}px;overflow:hidden}</style>${page}`;
  return `<div class="page-frame" style="width:${displayW}px;height:${Math.round(h * scale)}px"><iframe sandbox="" title="Página" srcdoc="${esc(doc)}" style="width:${w}px;height:${h}px;transform:scale(${scale})"></iframe></div>`;
}

export async function saveDocument(scope, name, html) {
  return api(`/api/scope/${scope}/write`, { method: 'POST', body: { name, content: html } });
}

export async function exportDocument({ url, kind, w, h, duration }, button) {
  const label = button?.textContent;
  try {
    if (button) { button.disabled = true; button.textContent = 'Exportando…'; }
    const job = await api('/api/export', { method: 'POST', body: { url, kind, w, h, duration } });
    const done = await pollJob(job, (u) => { if (button && u.progress) button.textContent = `Exportando ${Math.round(u.progress * 100)}%`; });
    downloadAll(done.result.files);
    toast(done.result.files.length > 1 ? `${done.result.files.length} arquivos baixados.` : 'Arquivo baixado.');
    return done.result.files;
  } catch (e) { toastErr(e); return null; } finally {
    if (button) { button.disabled = false; button.textContent = label; }
  }
}
