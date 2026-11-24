// Carrosséis: create with the agent, then manage projects, models, layouts, inspirations, media, kits and ghostwriters.
import { api, dropHtml, dropzone, esc, fmtDate, modal, store, toast, toastErr, uid } from './core.js';
import { mountThreads } from './workspace.js';
import { exportDocument, pageFrame, pagesFrom, saveDocument, splitHtml } from './pages.js';

const W = 1080, H = 1350;
const TABS = ['Criar', 'Projetos', 'Modelos', 'Layouts', 'Inspirações', 'Mídias', 'Kits de marca', 'Ghostwriters'];

const SYSTEM = `Você cria carrosséis para Instagram em português do Brasil.
Responda com uma frase curta e depois um único bloco \`\`\`html com um documento completo:
- cada página é <section class="page"> com exatamente ${W}×${H} px e overflow hidden;
- CSS numa tag <style> no <head>, sem JavaScript;
- fontes só do Google Fonts ou Fontshare, por <link>;
- títulos fortes, uma ideia por página, a primeira é a capa e a última fecha com a chamada;
- não invente dados nem logos; imagens só dos arquivos enviados, pelo nome exato.
Depois do bloco, escreva "Crítica:" e confira em uma linha cada página: leitura, hierarquia e contraste.`;

export function artifactCarousel(host, msg, thread, save, { w = W, h = H, label = 'Carrossel', animate = true, actions } = {}) {
  const { head, pages } = pagesFrom(msg.artifact.html);
  let mode = 'side', igIndex = 0;
  const paint = () => {
    host.innerHTML = `<div class="artifact">
      <div class="artifact-head">
        <div class="seg"><button data-v="side" class="${mode === 'side' ? 'on' : ''}">Lado a lado</button>${animate ? `<button data-v="ig" class="${mode === 'ig' ? 'on' : ''}">Instagram</button>` : ''}</div>
        <span class="grow"></span>
        ${animate ? '<button class="btn ghost sm" data-a="animate">Animar carrossel</button><button class="btn ghost sm" data-a="model">Salvar modelo</button><button class="btn ghost sm" data-a="layout">Salvar layout</button><button class="btn ghost sm" data-a="media">Adicionar ao acervo</button>' : ''}
        <button class="btn sm" data-a="png">Baixar PNG</button><button class="btn ghost sm" data-a="pdf">PDF</button>
      </div>
      ${mode === 'side' ? `<div class="pages">${pages.map((p, i) => `<div class="page-thumb">${pageFrame(head, p, w, h, w > h ? 300 : 180)}<small>${String(i + 1).padStart(2, '0')}</small></div>`).join('')}</div>`
        : `<div class="ig"><div class="ig-top"><i></i>seu perfil</div>${pageFrame(head, pages[igIndex], w, h, 300)}<div class="ig-nav"><button data-ig="-1" aria-label="Página anterior">‹</button><span>${igIndex + 1}/${pages.length}</span><button data-ig="1" aria-label="Próxima página">›</button></div></div>`}
      <p class="faint" style="font-size:10.5px;padding:0 12px 10px">Prévia local. Nada é publicado no Instagram. PNG e PDF preservam as páginas estáticas.</p>
    </div>`;
    host.querySelectorAll('[data-v]').forEach((b) => { b.onclick = () => { mode = b.dataset.v; paint(); }; });
    host.querySelectorAll('[data-ig]').forEach((b) => { b.onclick = () => { igIndex = (igIndex + +b.dataset.ig + pages.length) % pages.length; paint(); }; });
    host.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => act(b.dataset.a, b); });
  };
  async function act(kind, button) {
    const { url } = await saveDocument(thread.id, `${label.toLowerCase()}-${msg.id}.html`, msg.artifact.html);
    if (kind === 'png' || kind === 'pdf') return exportDocument({ url, kind, w, h }, button);
    if (kind === 'animate') return exportDocument({ url, kind: 'animate', w, h }, button);
    const addTo = async (key, item) => {
      const list = await store.get(key, []);
      list.unshift({ id: uid('c'), at: Date.now(), ...item });
      await store.set(key, list);
    };
    if (kind === 'model') { await addTo('carousel-modelos', { title: thread.title, html: msg.artifact.html }); toast('Salvo em Modelos.'); }
    if (kind === 'layout') { await addTo('carousel-layouts', { title: thread.title, html: `<!doctype html>${head}${pages[0]}` }); toast('Primeira página salva em Layouts.'); }
    if (kind === 'media') {
      const files = await exportDocument({ url, kind: 'png', w, h }, button);
      if (files) { await addTo('carousel-midias', { title: thread.title, files }); toast('Adicionado ao acervo de Mídias.'); }
    }
    return undefined;
  }
  paint();
}

// A simple add / list / delete screen for each secondary tab.
async function collection(host, { key, intro, fields, upload, render, use }) {
  let items = await store.get(key, []);
  const paint = () => {
    host.innerHTML = `<p class="page-sub" style="margin-top:14px">${esc(intro)}</p>
      ${fields ? '<button class="btn" data-add style="margin-top:12px">Adicionar</button>' : ''}
      ${upload ? `<div data-up style="margin-top:12px">${dropHtml('Arraste os arquivos aqui', 'imagens e vídeos')}</div>` : ''}
      <div class="coll-grid">${items.map((it) => `<article class="card coll-card" data-id="${it.id}">${render(it)}<div class="row">${use ? '<button class="btn sm" data-use>Usar</button>' : ''}<button class="btn danger sm" data-del>Excluir</button></div></article>`).join('')}</div>
      ${items.length ? '' : '<div class="empty">Nada por aqui ainda.</div>'}`;
    const add = host.querySelector('[data-add]');
    if (add) add.onclick = () => modal('Adicionar', fields.map(([k, label, type, tip]) => (type === 'area'
      ? `<label class="field">${label}<textarea class="input" data-f="${k}" rows="4" placeholder="${esc(tip || '')}"></textarea></label>`
      : `<label class="field">${label}<input class="input" data-f="${k}" type="${type || 'text'}" placeholder="${esc(tip || '')}"></label>`)).join(''), {
      onConfirm: async (d) => {
        const item = { id: uid('c'), at: Date.now() };
        d.querySelectorAll('[data-f]').forEach((n) => { item[n.dataset.f] = n.value.trim(); });
        items.unshift(item);
        await store.set(key, items);
        paint();
      },
    });
    const up = host.querySelector('[data-up] .drop');
    if (up) dropzone(up, {
      multiple: true, accept: 'image/*,video/*',
      onFiles: async (files) => {
        const saved = [];
        for (const f of files) saved.push(await api(`/api/scope/${key}/upload?name=${encodeURIComponent(f.name)}`, { method: 'POST', raw: f }));
        items.unshift({ id: uid('c'), at: Date.now(), title: saved[0].name, files: saved });
        await store.set(key, items);
        paint();
      },
    });
    host.querySelectorAll('[data-del]').forEach((b) => {
      b.onclick = async () => {
        items = items.filter((i) => i.id !== b.closest('[data-id]').dataset.id);
        await store.set(key, items);
        paint();
      };
    });
    host.querySelectorAll('[data-use]').forEach((b) => { b.onclick = () => use(items.find((i) => i.id === b.closest('[data-id]').dataset.id)); });
  };
  paint();
}

const mediaPreview = (it) => {
  const f = it.files?.[0];
  if (!f) return '';
  return f.kind === 'video' ? `<video src="${esc(f.url)}" controls preload="metadata"></video>` : `<img src="${esc(f.url)}" alt="">`;
};

const docPreview = (it) => {
  const { head, pages } = pagesFrom(it.html);
  return pageFrame(head, pages[0], W, H, 186);
};

export async function mountCarousel(view) {
  let tab = 0, opts = { kit: '', ghost: '', pages: '' }, seed = '';

  view.innerHTML = `<div class="page wide"><nav class="tabs" id="tabs" aria-label="Seções de carrosséis">${TABS.map((t, i) => `<button class="tab" data-tab="${i}"><small>${String(i + 1).padStart(2, '0')}</small>${t}</button>`).join('')}</nav><div id="tab-body" style="margin-top:14px"></div></div>`;
  const body = view.querySelector('#tab-body');

  async function contextual() {
    const [kits, ghosts, medias] = await Promise.all([store.get('carousel-kits', []), store.get('carousel-ghost', []), store.get('carousel-inspira', [])]);
    const kit = kits.find((k) => k.id === opts.kit), ghost = ghosts.find((g) => g.id === opts.ghost);
    return [
      kit && `Kit de marca "${kit.title}": cores ${kit.colors || 'livres'}; fontes ${kit.fonts || 'livres'}; notas: ${kit.notes || ''}`,
      ghost && `Escreva na voz de "${ghost.title}": ${ghost.voice}`,
      opts.pages && `Número de páginas: ${opts.pages}.`,
      medias.length && `Referências de inspiração da pessoa: ${medias.map((m) => `${m.title} ${m.url || ''}`).join('; ')}`,
    ].filter(Boolean).join('\n');
  }

  async function paintTab() {
    view.querySelectorAll('.tab').forEach((b) => b.classList.toggle('on', +b.dataset.tab === tab));
    body.innerHTML = '';
    if (tab === 0) {
      const [kits, ghosts] = await Promise.all([store.get('carousel-kits', []), store.get('carousel-ghost', [])]);
      const select = (name, label, items) => `<span class="mini-select"><label>${label}</label><select data-opt="${name}"><option value="">nenhum</option>${items.map((i) => `<option value="${i.id}" ${opts[name] === i.id ? 'selected' : ''}>${esc(i.title)}</option>`).join('')}</select></span>`;
      const threads = await mountThreads(body, {
        key: 'carousel', title: 'Novo carrossel', hint: 'Usa a sessão conectada da sua conta.',
        placeholder: 'Descreva seu carrossel ou peça um ajuste…', system: SYSTEM, seed,
        extraControls: `${select('kit', 'Kit', kits)}${select('ghost', 'Voz', ghosts)}<span class="mini-select"><label>Páginas</label><select data-opt="pages"><option value="">auto</option>${[2, 3, 5, 7, 10].map((n) => `<option ${opts.pages === String(n) ? 'selected' : ''}>${n}</option>`).join('')}</select></span>`,
        contextual,
        parse: (text) => {
          const { text: rest, html } = splitHtml(text);
          return html ? { text: rest, artifact: { html, summary: 'carrossel gerado' } } : { text };
        },
        artifact: artifactCarousel,
      });
      body.querySelectorAll('[data-opt]').forEach((n) => { n.onchange = () => { opts[n.dataset.opt] = n.value; }; });
      seed = '';
      return threads;
    }
    if (tab === 1) {
      const data = await store.get('threads-carousel', { threads: [] });
      const made = data.threads.map((t) => ({ t, art: [...t.messages].reverse().find((m) => m.artifact?.html) })).filter((x) => x.art);
      body.innerHTML = `<p class="page-sub">Todos os carrosséis que você já gerou.</p><div class="coll-grid">${made.map(({ t, art }) => `<article class="card coll-card">${docPreview(art.artifact)}<b>${esc(t.title)}</b><small class="faint">${fmtDate(t.at)}</small></article>`).join('')}</div>${made.length ? '' : '<div class="empty">Nenhum carrossel ainda. Crie o primeiro na aba Criar.</div>'}`;
      return undefined;
    }
    if (tab === 2 || tab === 3) {
      return collection(body, {
        key: tab === 2 ? 'carousel-modelos' : 'carousel-layouts',
        intro: tab === 2 ? 'Carrosséis que ficaram bons. Use um como ponto de partida para o próximo.' : 'Páginas salvas para repetir a mesma estrutura.',
        render: (it) => `${docPreview(it)}<b>${esc(it.title)}</b>`,
        use: (it) => {
          seed = `Siga este ${tab === 2 ? 'modelo' : 'layout'} e troque o conteúdo por: \n\n[seu tema]\n\nHTML de referência:\n${it.html}`;
          tab = 0;
          paintTab().catch(toastErr);
        },
      });
    }
    if (tab === 4) return collection(body, {
      key: 'carousel-inspira', intro: 'Links e ideias que o agente deve considerar ao criar.',
      fields: [['title', 'Título'], ['url', 'Link', 'url', 'https://…'], ['notes', 'O que você gosta nessa referência', 'area']],
      render: (it) => `<b>${esc(it.title)}</b>${it.url ? `<p>${esc(it.url)}</p>` : ''}<p>${esc(it.notes || '')}</p>`,
    });
    if (tab === 5) return collection(body, {
      key: 'carousel-midias', intro: 'Seu acervo: arquivos enviados e carrosséis exportados.', upload: true,
      render: (it) => `${mediaPreview(it)}<b>${esc(it.title)}</b><small class="faint">${it.files?.length || 0} arquivo(s)</small>`,
    });
    if (tab === 6) return collection(body, {
      key: 'carousel-kits', intro: 'Cores, fontes e regras da sua marca. Escolha um kit na hora de criar.',
      fields: [['title', 'Nome da marca'], ['colors', 'Cores', 'text', '#111111, #f7c948, #0075de'], ['fonts', 'Fontes', 'text', 'Switzer, Instrument Serif'], ['notes', 'Regras', 'area', 'Nunca usar gradiente. Logo sempre no canto.']],
      render: (it) => `<b>${esc(it.title)}</b><div class="swatches">${(it.colors || '').match(/#[0-9a-f]{3,8}/gi)?.map((c) => `<i style="background:${esc(c)}"></i>`).join('') || ''}</div><p>${esc(it.fonts || '')}</p><p>${esc(it.notes || '')}</p>`,
    });
    return collection(body, {
      key: 'carousel-ghost', intro: 'Vozes de escrita. Descreva o tom e cole um texto de exemplo, e o agente escreve assim.',
      fields: [['title', 'Nome da voz'], ['voice', 'Como essa voz escreve', 'area', 'Frases curtas, primeira pessoa, sem jargão. Exemplo: …']],
      render: (it) => `<b>${esc(it.title)}</b><p>${esc(it.voice || '')}</p>`,
    });
  }

  view.querySelector('#tabs').onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    tab = +b.dataset.tab;
    paintTab().catch(toastErr);
  };
  await paintTab();
}
