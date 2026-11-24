// Agent conversation panel (used by Chat, Studio and Carrosséis) plus Agenda, Inbox and Memória.
import { api, askAgent, dropzone, effortSelect, esc, fmtDate, modal, modelSelect, store, toast, toastErr, uid } from './core.js';

const HISTORY_TURNS = 10;

// One thread list with folders, a message log and a composer.
// artifact(msg, thread) renders what a reply produced; parse(text) splits text and artifact data.
export async function mountThreads(host, { key, title, hint, system, placeholder = 'Descreva o que você quer…', extraControls, parse, artifact, contextual, seed }) {
  const data = await store.get(`threads-${key}`, { folders: [], threads: [] });
  let currentId = data.threads[0]?.id || null;
  let model = 'claude-opus-5-5', effort = 'high', streaming = null, query = '', pendingFiles = [];
  const save = () => store.set(`threads-${key}`, data);
  const current = () => data.threads.find((t) => t.id === currentId);

  host.innerHTML = `<div class="ws">
    <aside class="ws-side">
      <div class="ws-side-head"><span>Projetos</span><button class="btn ghost sm" data-new-folder>+ Projeto</button></div>
      <input class="input" data-search placeholder="Buscar conversas" aria-label="Buscar conversas">
      <button class="btn ghost sm" data-new-thread>Nova conversa</button>
      <div data-tree></div>
    </aside>
    <section class="ws-main">
      <div class="ws-title"><b data-title></b><small>${esc(hint || '')}</small></div>
      <div class="ws-log" data-log></div>
      <div class="ws-composer">
        <div class="attachments" data-pending></div>
        <textarea data-input placeholder="${esc(placeholder)}" aria-label="Mensagem para o agente"></textarea>
        <div class="composer-foot">
          <button class="icon-add" data-attach aria-label="Anexar arquivo">+</button>
          <span class="chip"><span style="color:#d9774f">✱</span>Claude Code</span>
          ${modelSelect(model)}${effortSelect(effort)}
          <span data-extra style="display:contents">${extraControls || ''}</span>
          <span class="grow"></span>
          <button class="btn" data-send>Enviar</button>
        </div>
      </div>
    </section>
  </div>`;

  const $ = (s) => host.querySelector(s);
  $('[data-model]').onchange = (e) => { model = e.target.value; };
  $('[data-effort]').onchange = (e) => { effort = e.target.value; };

  function paintTree() {
    const match = (t) => !query || t.title.toLowerCase().includes(query);
    const threadBtn = (t) => `<button class="ws-thread ${t.id === currentId ? 'on' : ''}" data-thread="${t.id}"><span>${esc(t.title)}</span><small>${fmtDate(t.at)}</small></button>`;
    const group = (name, id, items) => `<div class="ws-folder"><span>${esc(name)}</span><small>${items.length}</small></div>${items.map(threadBtn).join('')}`;
    const loose = data.threads.filter((t) => !t.folder && match(t));
    $('[data-tree]').innerHTML = data.folders.map((f) => group(f.name, f.id, data.threads.filter((t) => t.folder === f.id && match(t)))).join('') + group('Sem projeto', '', loose);
  }

  function paintBubble(m, thread) {
    const me = m.who === 'me';
    const files = (m.files || []).map((f) => (f.kind === 'image' ? `<img src="${esc(f.url)}" alt="${esc(f.name)}">` : `<span class="chip">${esc(f.name)}</span>`)).join('');
    return `<article class="bubble ${me ? 'me' : ''}" data-msg="${m.id}">
      <span class="avatar">${me ? 'Você' : '✱'}</span>
      <div><b>${me ? 'Você' : 'Claude Code'}</b>
        ${files ? `<div class="attachments">${files}</div>` : ''}
        ${m.text ? `<div class="bubble-body">${esc(m.text)}</div>` : ''}
        <div data-artifact></div>
      </div>
    </article>`;
  }

  function paintLog() {
    const t = current();
    $('[data-title]').textContent = t?.title || title;
    const log = $('[data-log]');
    if (!t) { log.innerHTML = '<div class="empty">Escreva abaixo para começar.</div>'; return; }
    log.innerHTML = t.messages.map((m) => paintBubble(m, t)).join('');
    for (const m of t.messages) {
      if (m.artifact && artifact) artifact(log.querySelector(`[data-msg="${m.id}"] [data-artifact]`), m, t, save);
    }
    log.scrollTop = log.scrollHeight;
  }

  function newThread(firstText) {
    const t = { id: uid('t'), title: (firstText || 'Nova conversa').slice(0, 60), at: Date.now(), folder: null, messages: [] };
    data.threads.unshift(t);
    currentId = t.id;
    return t;
  }

  async function send(textOverride) {
    const input = $('[data-input]');
    const text = (textOverride ?? input.value).trim();
    if (streaming) { streaming.abort(); return; }
    if (!text) return;
    const t = current() || newThread(text);
    if (!t.messages.length) t.title = text.slice(0, 60);
    t.at = Date.now();
    const mine = { id: uid('m'), who: 'me', text, files: pendingFiles };
    pendingFiles = [];
    $('[data-pending]').innerHTML = '';
    t.messages.push(mine);
    input.value = '';
    const reply = { id: uid('m'), who: 'agent', text: '' };
    t.messages.push(reply);
    paintTree();
    paintLog();
    const bubbleBody = () => {
      const node = host.querySelector(`[data-msg="${reply.id}"]`);
      let body = node?.querySelector('.bubble-body');
      if (node && !body) {
        body = document.createElement('div');
        body.className = 'bubble-body';
        node.querySelector('[data-artifact]').before(body);
      }
      return body;
    };
    bubbleBody().textContent = 'Trabalhando…';
    streaming = new AbortController();
    $('[data-send]').textContent = 'Parar';
    let raw = '';
    try {
      const context = await (contextual?.() ?? '');
      const history = t.messages.slice(0, -2).slice(-HISTORY_TURNS).map((m) => `${m.who === 'me' ? 'Pessoa' : 'Você'}: ${m.text}${m.artifact?.summary ? ` [${m.artifact.summary}]` : ''}`).join('\n\n');
      const attached = t.messages.flatMap((m) => m.files || []).map((f) => f.name);
      const prompt = [
        history && `Conversa até aqui:\n${history}`,
        attached.length && `Arquivos desta conversa, na pasta atual (use a ferramenta Read para ver): ${attached.join(', ')}`,
        context,
        `Pedido atual: ${text}`,
      ].filter(Boolean).join('\n\n');
      const final = await askAgent({
        prompt, system, model, effort, scope: t.id, signal: streaming.signal,
        onText: (v) => { raw += v; const b = bubbleBody(); if (b) b.textContent = parse ? 'Trabalhando…' : raw; },
      });
      if (parse) {
        const parsed = await parse(final, t);
        reply.text = parsed.text;
        reply.artifact = parsed.artifact || null;
      } else reply.text = final;
    } catch (e) {
      reply.text = e.name === 'AbortError' ? (raw || 'Interrompido.') : `Não consegui responder: ${e.message}`;
    }
    streaming = null;
    $('[data-send]').textContent = 'Enviar';
    await save().catch(toastErr);
    paintLog();
  }

  host.addEventListener('click', (e) => {
    const thread = e.target.closest('[data-thread]');
    if (thread) { currentId = thread.dataset.thread; paintTree(); paintLog(); }
  });
  $('[data-send]').onclick = () => send();
  $('[data-input]').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  });
  $('[data-search]').oninput = (e) => { query = e.target.value.toLowerCase(); paintTree(); };
  $('[data-new-thread]').onclick = () => { newThread(); save(); paintTree(); paintLog(); $('[data-input]').focus(); };
  $('[data-new-folder]').onclick = () => modal('Novo projeto', '<label class="field">Nome<input class="input" id="f-name"></label><p class="muted" style="font-size:11px">A conversa aberta entra nesse projeto.</p>', {
    confirm: 'Criar projeto',
    onConfirm: async (d) => {
      const name = d.querySelector('#f-name').value.trim();
      if (!name) return false;
      const folder = { id: uid('f'), name };
      data.folders.push(folder);
      if (current()) current().folder = folder.id;
      await save();
      paintTree();
    },
  });
  dropzone($('[data-attach]'), {
    multiple: true,
    onFiles: async (files) => {
      const t = current() || newThread();
      for (const f of files) {
        pendingFiles.push(await api(`/api/scope/${t.id}/upload?name=${encodeURIComponent(f.name)}`, { method: 'POST', raw: f }));
      }
      $('[data-pending]').innerHTML = pendingFiles.map((f) => `<span class="chip">${esc(f.name)}</span>`).join('');
      paintTree();
    },
  });

  paintTree();
  paintLog();
  if (seed) { $('[data-input]').value = seed; $('[data-input]').focus(); }
  return { send, setInput: (v) => { $('[data-input]').value = v; $('[data-input]').focus(); }, newThread: () => { newThread(); paintTree(); paintLog(); } };
}

export async function mountChat(view) {
  view.innerHTML = `<div class="page wide"><div class="dots"><i></i><i></i><i></i></div><h1 class="page-title">Chat</h1><p class="page-sub" style="margin-bottom:14px">Converse com o agente sobre qualquer projeto. Ele lê seu perfil e sua memória.</p><div id="threads"></div></div>`;
  await mountThreads(view.querySelector('#threads'), {
    key: 'chat', title: 'Nova conversa', hint: 'Usa a sessão conectada da sua conta do Claude Code.',
    system: 'Você é o assistente do Agent Design OS, um estúdio de criação de conteúdo. Responda em português do Brasil, direto e útil.',
  });
}

const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export async function mountAgenda(view) {
  let events = await store.get('agenda', []);
  const now = new Date();
  let year = now.getFullYear(), month = now.getMonth();

  function paint() {
    const first = new Date(year, month, 1);
    const start = new Date(first);
    start.setDate(1 - first.getDay());
    const days = Array.from({ length: 42 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; });
    view.innerHTML = `<div class="page wide"><div class="dots"><i></i><i></i><i></i></div>
      <div class="row" style="justify-content:space-between;flex-wrap:wrap"><h1 class="page-title">Agenda</h1>
        <div class="row"><button class="btn ghost sm" data-m="-1" aria-label="Mês anterior">‹</button><b style="min-width:130px;text-align:center">${MONTHS[month]} de ${year}</b><button class="btn ghost sm" data-m="1" aria-label="Próximo mês">›</button></div></div>
      <p class="page-sub">Planeje gravações e publicações. Clique em um dia para adicionar.</p>
      <div class="cal">
        ${['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((d) => `<div class="cal-h">${d}</div>`).join('')}
        ${days.map((d) => {
          const k = iso(d);
          return `<button class="cal-day ${d.getMonth() !== month ? 'off' : ''} ${k === iso(now) ? 'today' : ''}" data-day="${k}"><span>${d.getDate()}</span>${events.filter((e) => e.date === k).map((e) => `<i class="cal-ev" style="font-style:normal">${esc(e.title)}</i>`).join('')}</button>`;
        }).join('')}
      </div></div>`;
    view.querySelectorAll('[data-m]').forEach((b) => { b.onclick = () => { month += +b.dataset.m; if (month < 0) { month = 11; year--; } if (month > 11) { month = 0; year++; } paint(); }; });
    view.querySelectorAll('[data-day]').forEach((b) => { b.onclick = () => openDay(b.dataset.day); });
  }

  function openDay(date) {
    const list = events.filter((e) => e.date === date);
    const dlg = modal(`Dia ${date.split('-').reverse().join('/')}`, `
      ${list.map((e) => `<div class="list-row"><span>${esc(e.title)}</span><button class="btn danger sm" data-del="${e.id}">Excluir</button></div>`).join('')}
      <label class="field">Novo compromisso<input class="input" id="ev" placeholder="Gravar reel sobre…"></label>`, {
      confirm: 'Adicionar',
      onConfirm: async (d) => {
        const title = d.querySelector('#ev').value.trim();
        if (!title) return false;
        events.push({ id: uid('e'), date, title });
        await store.set('agenda', events);
        paint();
      },
    });
    dlg.addEventListener('click', async (e) => {
      const id = e.target.dataset?.del;
      if (!id) return;
      events = events.filter((x) => x.id !== id);
      await store.set('agenda', events);
      dlg.close();
      paint();
    });
  }
  paint();
}

export async function mountInbox(view) {
  let items = await store.get('inbox', []);
  const { refreshInbox } = await import('./app.js');
  items = items.map((i) => ({ ...i, read: true }));
  const unreadBefore = new Set((await store.get('inbox', [])).filter((i) => !i.read).map((i) => i.id));
  await store.set('inbox', items);
  refreshInbox();
  const paint = () => {
    view.innerHTML = `<div class="page"><div class="dots"><i></i><i></i><i></i></div>
      <div class="row" style="justify-content:space-between"><h1 class="page-title">Inbox</h1>${items.length ? '<button class="btn ghost sm" id="clear">Limpar tudo</button>' : ''}</div>
      <p class="page-sub">Quando um render termina, o aviso chega aqui.</p>
      <div class="list">${items.map((i) => `<a class="list-row ${unreadBefore.has(i.id) ? 'unread' : ''}" href="${esc(i.link || '#inbox')}"><span>${esc(i.text)}</span><small>${fmtDate(i.at)}</small></a>`).join('') || '<div class="empty">Nada por aqui ainda. Produza um reel para receber o primeiro aviso.</div>'}</div></div>`;
    const clear = view.querySelector('#clear');
    if (clear) clear.onclick = async () => { items = []; await store.set('inbox', items); paint(); };
  };
  paint();
}

export async function mountMemory(view) {
  let notes = await store.get('memory', []);
  const paint = () => {
    view.innerHTML = `<div class="page"><div class="dots"><i></i><i></i><i></i></div><h1 class="page-title">Memória</h1>
      <p class="page-sub">O que você escrever aqui o agente lê em toda conversa: seu tom de voz, regras de marca, o que evitar.</p>
      <form class="row" id="add" style="margin-top:16px"><input class="input" id="note" placeholder="Nunca uso emoji nas legendas." aria-label="Nova nota"><button class="btn">Lembrar</button></form>
      <div class="list">${notes.map((n) => `<div class="list-row"><span>${esc(n.text)}</span><small>${fmtDate(n.at)}</small><button class="btn danger sm" data-del="${n.id}">Esquecer</button></div>`).join('') || '<div class="empty">Sem notas. Comece pelo seu tom de voz.</div>'}</div></div>`;
    view.querySelector('#add').onsubmit = async (e) => {
      e.preventDefault();
      const text = view.querySelector('#note').value.trim();
      if (!text) return;
      notes.unshift({ id: uid('n'), text, at: Date.now() });
      await store.set('memory', notes).catch(toastErr);
      toast('Guardado na memória.');
      paint();
    };
    view.querySelectorAll('[data-del]').forEach((b) => { b.onclick = async () => { notes = notes.filter((n) => n.id !== b.dataset.del); await store.set('memory', notes); paint(); }; });
  };
  paint();
}
