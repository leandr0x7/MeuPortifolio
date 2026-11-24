// Visão geral: setup banner, assistant usage, audience and creation shortcuts.
import { api, esc, fmtDate, modal, store, toast, toastErr } from './core.js';
import { openConnections } from './app.js';

const NETWORKS = [
  ['youtube', 'YouTube', 'Inscritos', '#e5322d', '▶'],
  ['instagram', 'Instagram', 'Seguidores', '#d6336c', '◎'],
  ['tiktok', 'TikTok', 'Seguidores', '#17171c', '♪'],
  ['linkedin', 'LinkedIn', 'Seguidores', '#0a66c2', 'in'],
];

const NIGHT = `<svg viewBox="0 0 250 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  ${Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 67) % 250}" cy="${(i * 41) % 96}" r="${i % 5 === 0 ? 1 : .5}" fill="#fff" opacity="${.3 + (i % 4) * .18}"/>`).join('')}
  <g fill="none" stroke-width="2.2" stroke-linecap="round">
    <circle cx="70" cy="62" r="15" stroke="#7fe0c9" style="filter:drop-shadow(0 0 6px #7fe0c9)"/>
    <path d="M125 44v36M107 62h36M112 49l26 26M138 49l-26 26" stroke="#f0a269" style="filter:drop-shadow(0 0 6px #f0a269)"/>
    <path d="M180 42l5 15 15 5-15 5-5 15-5-15-15-5 15-5z" stroke="#7fa8ff" style="filter:drop-shadow(0 0 6px #7fa8ff)"/>
  </g>
  <path d="M0 132c38-24 62-20 96-6s72 8 154-22v86H0z" fill="#241a3d"/>
  <path d="M0 152c44-12 80-4 120 2s90-2 130-20v56H0z" fill="#141027"/>
  <path d="M104 190c8-16 18-26 34-34-10 12-14 22-16 34z" fill="#8c6a8f" opacity=".6"/>
</svg>`;

const relDate = (t) => new Date(t).toLocaleString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export async function mountHome(view) {
  const [usage, audience, reels, profile] = await Promise.all([
    api('/api/usage').catch(() => ({ claude: { available: false, percent: 0 }, codex: { available: false, percent: 0 } })),
    store.get('audience', {}), api('/api/reels').catch(() => []), store.get('profile', {}),
  ]);
  let mode = 'orb';

  const usageItem = (u, label, color, glyph, windowLabel) => `
    <div class="usage-item" style="--orb:${color};--fill:${u.percent}%">
      ${mode === 'orb' ? `<div class="orb"><span>${glyph}</span></div>` : ''}
      <div>
        <div class="usage-num">${u.percent}<small>%</small></div>
        ${mode === 'bar' ? `<div class="usage-bar"><i style="width:${u.percent}%"></i></div>` : ''}
        <p style="font-size:11px;margin-top:6px"><span style="color:${color}">●</span> ${label}, ${windowLabel}</p>
        <p class="mono faint" style="font-size:9.5px;margin-top:6px">${u.available ? (u.resetsAt ? `Renova em ${esc(relDate(u.resetsAt))}` : 'Sem uso nessa janela') : 'Sem registros neste computador'}</p>
      </div>
    </div>`;

  const paintUsage = () => {
    view.querySelector('#usage-grid').innerHTML =
      usageItem(usage.claude, 'Claude Code', '#d9774f', '✱', 'janela de 5 horas') +
      usageItem(usage.codex, 'Codex', '#6d78e8', '›_', 'janela de 7 dias');
    view.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('on', b.dataset.mode === mode));
  };

  const paintAudience = () => {
    view.querySelector('#aud').innerHTML = NETWORKS.map(([id, name, unit, color, glyph]) => {
      const a = audience[id];
      return `<div class="card aud">
        <div class="aud-head"><span style="background:${color}">${glyph}</span><span>${name}</span></div>
        <p class="aud-num ${a?.count != null ? 'big' : ''}">${a?.count != null ? a.count.toLocaleString('pt-BR') : 'Ainda sem números'}</p>
        <small class="muted">${a?.handle ? esc(a.handle) + ' · ' : ''}${unit}</small>
        <div class="aud-foot"><small>${id === 'youtube' ? 'Puxa os inscritos com sua chave' : a?.at ? `Atualizado em ${fmtDate(a.at)}` : 'Nenhum perfil vinculado'}</small>
        <button class="btn white sm" data-net="${id}">${a ? 'Atualizar' : id === 'youtube' ? 'Adicionar chave' : 'Vincular perfil'}</button></div>
      </div>`;
    }).join('');
  };

  view.innerHTML = `<div class="page">
    <section class="hero-card">
      <div class="night">${NIGHT}</div>
      <div class="hero-body">
        <small style="font-size:10.5px">Comece pelo seu mundo</small>
        <h1>${profile.name ? `Olá, ${esc(profile.name)}. Seu Agent Design OS está aqui.` : 'Configure seu Agent Design OS.'}</h1>
        <p class="muted" style="font-size:12px">Traga seu mundo para o foco. Comece pelo que você já usa.</p>
        <div class="hero-steps"><span><b>1</b>Seu perfil</span><span><b>2</b>Suas conexões</span></div>
        <button class="btn" id="setup-btn">Deixe do seu jeito</button>
        <div class="hero-conn"><span>◎</span><span style="color:#f0a269">✱</span><span style="color:#7fa8ff">✦</span></div>
      </div>
    </section>

    <section class="card usage">
      <div class="dots"><i style="background:#a862e8"></i><i style="background:#a862e8"></i><i style="background:#a862e8"></i></div>
      <div class="usage-head"><b>Uso dos assistentes</b>
        <div class="row">
          <div class="seg"><button data-mode="orb">Orbe</button><button data-mode="bar">Barra</button></div>
          <button class="btn ghost sm" id="usage-details">Detalhes</button>
          <button class="btn ghost sm" id="usage-refresh" aria-label="Atualizar uso">↻</button>
        </div>
      </div>
      <div class="usage-grid" id="usage-grid"></div>
    </section>

    <div class="row" style="justify-content:space-between;margin-top:26px"><h2 class="section-title">Sua audiência.</h2><button class="btn ghost sm" id="manage-profile">Gerenciar perfil</button></div>
    <div class="aud-grid" id="aud"></div>

    <h2 class="section-title" style="margin-top:26px">Seu espaço de <em>criação</em></h2>
    <div class="create-grid">
      <a class="create-card" href="#studio"><b>Studio</b><small>Imagem, vídeo, site, apresentação, motion e LUT, conversando com o agente.</small></a>
      <a class="create-card" href="#carousel"><b>Carrosséis</b><small>Da ideia às páginas prontas para baixar em PNG ou PDF.</small></a>
      <a class="create-card" href="#reels"><b>Reels</b><small>${reels.length ? `${reels.length} ${reels.length === 1 ? 'projeto' : 'projetos'}. Continue de onde parou.` : 'Mande a gravação e aprove a planta de telas antes do render.'}</small></a>
    </div>
  </div>`;

  paintUsage();
  paintAudience();

  const openProfile = () => modal('Seu perfil', `
    <label class="field">Nome<input class="input" id="p-name" value="${esc(profile.name || '')}"></label>
    <label class="field">Sobre você e sua marca<textarea class="input" id="p-about" rows="4" placeholder="O que você faz, para quem, como fala.">${esc(profile.about || '')}</textarea></label>
    <p class="muted" style="font-size:11px">O agente lê isto em toda conversa.</p>`, {
    onConfirm: async (d) => {
      profile.name = d.querySelector('#p-name').value.trim();
      profile.about = d.querySelector('#p-about').value.trim();
      await store.set('profile', profile);
      toast('Perfil salvo.');
      location.hash === '#home' ? mountHome(view) : (location.hash = '#home');
    },
  });

  view.querySelector('#setup-btn').onclick = () => {
    const dlg = openProfile();
    const conn = document.createElement('button');
    conn.className = 'btn ghost';
    conn.textContent = 'Ver conexões';
    conn.onclick = () => { dlg.close(); openConnections().catch(toastErr); };
    dlg.querySelector('.modal-foot').prepend(conn);
  };
  view.querySelector('#manage-profile').onclick = openProfile;

  view.querySelectorAll('[data-mode]').forEach((b) => { b.onclick = () => { mode = b.dataset.mode; paintUsage(); }; });
  view.querySelector('#usage-refresh').onclick = async () => {
    try { Object.assign(usage, await api('/api/usage')); paintUsage(); toast('Uso atualizado.'); } catch (e) { toastErr(e); }
  };
  view.querySelector('#usage-details').onclick = async () => {
    const settings = await store.get('settings', {});
    const c = usage.claude;
    modal('Uso dos assistentes', `
      <p class="muted" style="font-size:12px">Claude Code: ${(c.tokens || 0).toLocaleString('pt-BR')} tokens de entrada e saída nas últimas 5 horas, lidos dos registros deste computador. O plano não informa o limite, então a porcentagem usa o teto abaixo.</p>
      <label class="field">Teto da janela de 5 horas, em tokens<input class="input" id="cap" type="number" min="1000" step="1000" value="${c.cap || settings.claudeCap || 2000000}"></label>
      <p class="muted" style="font-size:12px">Codex: o valor vem do último registro de limite salvo pelo próprio Codex.</p>`, {
      onConfirm: async (d) => {
        await store.set('settings', { ...settings, claudeCap: Math.max(1000, +d.querySelector('#cap').value || 2000000) });
        Object.assign(usage, await api('/api/usage'));
        paintUsage();
      },
    });
  };

  view.querySelector('#aud').addEventListener('click', (e) => {
    const id = e.target.dataset?.net;
    if (!id) return;
    const [, name, unit] = NETWORKS.find((n) => n[0] === id);
    const a = audience[id] || {};
    const save = async (patch) => {
      audience[id] = { ...a, ...patch, at: Date.now() };
      await store.set('audience', audience);
      paintAudience();
    };
    if (id === 'youtube') {
      modal(name, `
        <label class="field">@ do canal<input class="input" id="h" value="${esc(a.handle || '')}" placeholder="@seucanal"></label>
        <label class="field">Chave da YouTube Data API<input class="input" id="k" type="password" autocomplete="off" placeholder="Fica só neste computador. Deixe vazio para manter a atual."></label>
        <label class="field">Ou digite o número<input class="input" id="n" type="number" min="0" value="${a.count ?? ''}"></label>`, {
        onConfirm: async (d) => {
          const handle = d.querySelector('#h').value.trim();
          const key = d.querySelector('#k').value.trim();
          const typed = d.querySelector('#n').value;
          if (handle && (key || typed === '')) {
            const r = await api('/api/audience/youtube', { method: 'POST', body: { handle, key } });
            await save({ handle, count: r.subscribers });
          } else await save({ handle, count: typed === '' ? null : +typed });
        },
      });
    } else {
      modal(name, `
        <label class="field">Perfil<input class="input" id="h" value="${esc(a.handle || '')}" placeholder="@seuperfil"></label>
        <label class="field">${unit}<input class="input" id="n" type="number" min="0" value="${a.count ?? ''}"></label>
        <p class="muted" style="font-size:11px">Essa rede não libera o número sem login, então você atualiza à mão.</p>`, {
        onConfirm: (d) => save({ handle: d.querySelector('#h').value.trim(), count: d.querySelector('#n').value === '' ? null : +d.querySelector('#n').value }),
      });
    }
  });
}
