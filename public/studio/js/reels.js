// Reels: project list, the nine-step editor, plan approval and versions.
import { api, dropHtml, dropzone, effortSelect, esc, fmtClock, fmtSize, fmtTime, gradeCss, modal, modelSelect, pollJob, toast, toastErr } from './core.js';
import { FONTS, GRADES, PALETTES, ROLE_NAMES, STEPS, STYLES, colorsFromText, contrast, loadFont, projectColors, projectFonts } from './shared.js';
import { createStage, drawCardThumb } from './reel-overlay.js';

const STYLE_IDS = Object.keys(STYLES);
const HOLDER = '<small class="faint">Nada ainda.</small>';
const FILE_ACCEPT = 'image/*,video/*,.pdf,.svg';
const LEVELS = [['discreta', 'Discreta', '-16 LU abaixo da voz'], ['presente', 'Presente', '-13 LU abaixo da voz, o padrão'], ['marcante', 'Marcante', '-10 LU abaixo da voz, só se a voz estiver muito limpa']];
const DENSITIES = [['pouco', 'Pouco', 'um efeito a cada 3 s, só nos cortes de cena'], ['medio', 'Médio', 'cerca de um efeito a cada 1,5 s'], ['muito', 'Muito', 'quase um efeito por segundo']];
const FONT_CATS = ['todas', 'sans', 'serif', 'display', 'manuscrita', 'mono'];

export async function mountReels(view) {
  await showList(view);
}

// ---------- Project list ----------

async function showList(view) {
  const reels = await api('/api/reels');
  const versions = reels.flatMap((r) => (r.versions || []).map((v) => ({ reel: r, version: v })));
  const stateLabel = (r) => {
    if (r.finalVersion) return ['final pronto', 'on'];
    if (r.versions?.length) return [`prévia v${r.versions.length} pronta`, 'on'];
    if (r.plan) return ['na entrega', 'ok'];
    return [r.video ? 'em edição' : 'sem vídeo', ''];
  };

  view.innerHTML = `<div class="page">
    <div class="dots"><i></i><i></i><i></i></div>
    <h1 class="page-title">Reels</h1>
    <p class="page-sub">O estúdio de reels: quatro estilos validados, a sua pele, um agente autor.</p>
    <div class="reel-id" style="margin:22px 0"><span>▶</span><div><b>Estúdio de reels</b><small>reels</small></div></div>

    <section class="card panel">
      <h2 style="margin-top:0">Novo reel</h2>
      <div id="new-drop" style="margin-top:12px">${dropHtml('Arraste o vídeo do seu reel aqui', 'ou clique para escolher · mp4, mov, webm', 'big-drop')}</div>
      <button class="btn ghost sm" id="by-path" style="margin-top:10px">O vídeo já está numa pasta? Crie o projeto e cole o caminho</button>
    </section>

    <section class="card panel" style="margin-top:14px">
      <div class="row" style="justify-content:space-between;margin-bottom:12px"><h2 style="margin:0">Seus reels</h2><span class="mono faint" style="font-size:10px">${reels.length} ${reels.length === 1 ? 'projeto' : 'projetos'}</span></div>
      <div class="reels-list">${reels.map((r) => {
        const [label, cls] = stateLabel(r);
        return `<div class="reel-tile"><div style="min-width:0"><b>${esc(r.name)}</b><small>${esc(STYLES[r.style].name)} · etapa ${(r.step || 0) + 1}</small><span class="chip ${cls}">${label}</span></div><button class="btn" data-open="${r.id}">${r.finalVersion ? 'Abrir' : 'Continuar'}</button></div>`;
      }).join('') || '<div class="empty">Nenhum reel ainda. Arraste um vídeo acima para começar.</div>'}</div>
    </section>

    <section class="card panel" style="margin-top:14px">
      <div class="row" style="justify-content:space-between;margin-bottom:6px"><h2 style="margin:0">Biblioteca de reels</h2><span class="mono faint" style="font-size:10px">seus reels renderizados</span></div>
      <p class="panel-lead">Aplique as escolhas de um reel (estilo, fontes, cores, cor da imagem e som) num reel novo, para chegar a um resultado parecido sem mexer em tudo de novo.</p>
      <div class="lib-grid">${versions.map(({ reel, version }) => `<div class="lib-card"><video src="${esc(version.url)}" controls preload="metadata" playsinline></video><div>
        <span class="chip on">${reel.finalVersion === version.n ? 'seu reel · final' : 'seu reel · prévia'}</span>
        <b>${esc(reel.name)}</b>
        <small>${esc(STYLES[reel.style].name)} · v${version.n} · ${fmtTime(version.duration)}<br>${version.lufs ?? '?'} LUFS · ${version.screens} telas · ${version.sfx} SFX</small>
        <div class="stack"><button class="btn sm" data-from="${reel.id}">Novo reel com estas escolhas</button></div></div></div>`).join('') || '<div class="empty">Seus reels prontos aparecem aqui.</div>'}</div>
    </section>
  </div>`;

  const create = async (from) => api('/api/reels', { method: 'POST', body: from ? { from } : {} });
  view.querySelectorAll('[data-open]').forEach((b) => { b.onclick = async () => showEditor(view, await api(`/api/reels/${b.dataset.open}`)); });
  view.querySelectorAll('[data-from]').forEach((b) => { b.onclick = async () => showEditor(view, await create(b.dataset.from)); });
  view.querySelector('#by-path').onclick = async () => showEditor(view, await create());
  dropzone(view.querySelector('#new-drop .drop'), {
    accept: 'video/*,.mkv',
    onFiles: async ([file]) => {
      toast('Enviando o vídeo…');
      const p = await create();
      showEditor(view, await api(`/api/reels/${p.id}/video?name=${encodeURIComponent(file.name)}`, { method: 'POST', raw: file }));
    },
  });
}

// ---------- Editor ----------

function showEditor(view, initial) {
  let p = initial, job = null, segments = [], stage = null, previewVersion = null;
  let model = 'claude-opus-5-5', effort = 'high', fontCat = 'todas', planStatus = null;

  const patch = async (changes) => {
    Object.assign(p, changes);
    paintSteps();
    paintPreviewStyle();
    try { p = await api(`/api/reels/${p.id}`, { method: 'PATCH', body: changes }); } catch (e) { toastErr(e); }
  };

  view.innerHTML = `<div class="page wide" style="max-width:1180px">
    <div class="dots"><i></i><i></i><i></i></div>
    <h1 class="page-title">Reels</h1>
    <p class="page-sub">O estúdio de reels: quatro estilos validados, a sua pele, um agente autor.</p>
    <div class="reel-head">
      <div class="reel-id"><span>▶</span><div><b>Estúdio de reels</b><small id="reel-name"></small></div></div>
      <div class="reel-actions"><span class="status-pill"><i></i><span id="status-text"></span></span>
        <button class="btn ghost sm" id="stop" hidden>Interromper</button>
        <button class="btn ghost sm" id="back">← Seus reels</button>
        <button class="btn danger sm" id="del">Excluir</button></div>
    </div>
    <div class="steps" id="steps" role="tablist" aria-label="Etapas do reel"></div>
    <div class="studio-grid">
      <div class="phone-col">
        <div class="phone-switch" id="phone-switch" hidden></div>
        <div class="phone" id="phone">
          <div class="phone-video" id="phone-video"><video id="video" playsinline preload="metadata"></video></div>
          <div class="phone-overlay" id="overlay"></div>
          <div class="phone-empty" id="phone-empty">Seu vídeo aparece aqui, recortado em 9:16.</div>
          <div class="phone-controls" id="controls" hidden><button id="play" aria-label="Reproduzir">▶</button><span id="time">0:00</span><input id="scrub" type="range" min="0" max="1000" value="0" aria-label="Posição do vídeo"><button id="mute" aria-label="Som">🔊</button></div>
        </div>
        <div class="phone-meta" id="phone-meta"></div>
      </div>
      <section class="card panel" id="panel"></section>
    </div>
    <div id="job"></div>
    <section class="composer">
      <div class="composer-log" id="log"></div>
      <div class="composer-input"><span>&gt;</span><textarea id="prompt" placeholder="Pergunte, peça uma correção ou descreva o que você quer no reel…" aria-label="Pedido para o agente"></textarea></div>
      <div class="composer-foot">${modelSelect(model)}${effortSelect(effort)}
        <span class="grow"></span>
        <button class="btn ghost" id="send">Enviar</button>
        <button class="btn" id="produce">Produzir o reel</button></div>
    </section>
  </div>`;

  const $ = (s) => view.querySelector(s);
  const video = $('#video');
  $('[data-model]').onchange = (e) => { model = e.target.value; };
  $('[data-effort]').onchange = (e) => { effort = e.target.value; };

  // ---- Phone preview ----

  function fitOverlay() {
    if (stage) stage.stage.style.transform = `scale(${$('#phone').clientWidth / 1080})`;
  }

  function rebuildStage() {
    stage = createStage($('#overlay'), p, segments);
    fitOverlay();
    syncFrame();
  }

  function syncFrame() {
    if (!stage) return;
    const t = video.currentTime || 0;
    stage.seek(t);
    // Split screens show the face in the lower half at the same crop the render uses.
    const split = !previewVersion && stage.layoutAt(t) === 'L2';
    const scale = $('#phone').clientWidth / 1080;
    const wrap = $('#phone-video');
    wrap.style.top = split ? '50%' : '0';
    wrap.style.height = split ? '50%' : '100%';
    video.style.height = split ? `${1920 * scale}px` : '100%';
    video.style.top = split ? `${-240 * scale}px` : '0';
  }

  let raf = 0;
  const loop = () => {
    if (!document.body.contains(video)) return;
    syncFrame();
    const d = video.duration || 0;
    $('#time').textContent = fmtTime(video.currentTime || 0);
    if (d && document.activeElement !== $('#scrub')) $('#scrub').value = (video.currentTime / d) * 1000;
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  $('#play').onclick = () => (video.paused ? video.play() : video.pause());
  video.onplay = () => { $('#play').textContent = '❚❚'; $('#play').setAttribute('aria-label', 'Pausar'); };
  video.onpause = () => { $('#play').textContent = '▶'; $('#play').setAttribute('aria-label', 'Reproduzir'); };
  $('#scrub').oninput = (e) => { if (video.duration) video.currentTime = (e.target.value / 1000) * video.duration; };
  $('#mute').onclick = () => { video.muted = !video.muted; $('#mute').textContent = video.muted ? '🔇' : '🔊'; };

  function paintPhone() {
    const has = !!p.video;
    $('#phone-empty').hidden = has;
    $('#controls').hidden = !has;
    video.hidden = !has;
    if (!has) { $('#phone-meta').textContent = ''; return; }
    const src = previewVersion?.url || (p.processed ? `/files/reels/${p.id}/${p.processed.file}` : p.video.url);
    if (video.getAttribute('src') !== src) video.src = src;
    const v = previewVersion;
    $('#phone-meta').textContent = v
      ? `Prévia v${v.n} · ${fmtTime(v.duration)} · ${v.lufs ?? '?'} LUFS · ${v.screens} telas · ${v.sfx} SFX`
      : `${p.video.width}×${p.video.height} · ${String(p.video.fps).replace('.', ',')} FPS · ${fmtTime(p.video.duration)} · ${fmtSize(p.video.size)}`;
    const sw = $('#phone-switch');
    sw.hidden = !p.versions?.length;
    sw.innerHTML = `<button data-v="0" class="${v ? '' : 'on'}">Bruto</button>${(p.versions || []).map((x) => `<button data-v="${x.n}" class="${v?.n === x.n ? 'on' : ''}">Prévia v${x.n}</button>`).join('')}`;
    paintPreviewStyle();
  }
  $('#phone-switch').onclick = (e) => {
    if (!e.target.dataset.v) return;
    showVersion(+e.target.dataset.v);
  };

  function showVersion(n) {
    previewVersion = p.versions.find((v) => v.n === n) || null;
    paintPhone();
    video.currentTime = 0;
  }

  function paintPreviewStyle() {
    if (!p.video) return;
    video.style.filter = previewVersion ? '' : gradeCss(p.grade.id, p.grade.intensity);
    $('#overlay').hidden = !!previewVersion;
    rebuildStage();
  }

  // ---- Step bar and status ----

  const stepNote = (i) => {
    const f = projectFonts(p);
    return [
      p.video?.file || 'mande o vídeo',
      [p.cut ? 'vai cortar' : 'sem corte', p.audio ? 'vai tratar o áudio' : 'sem tratamento'].join(' · '),
      STYLES[p.style].name,
      `${f.hero} · ${f.text}`,
      { native: 'nativa do estilo', preset: p.colors.palette, system: 'meu design system', custom: 'paleta própria' }[p.colors.mode],
      `${GRADES[p.grade.id].name} · ${p.grade.intensity}%`,
      [p.sound.music ? 'com música' : 'sem música', p.sound.sfx ? 'efeitos' : 'sem efeitos'].join(' · '),
      p.refs.files.length || p.refs.links.length ? `${p.refs.files.length + p.refs.links.length} itens` : 'opcional',
      'planta, cards e final',
    ][i];
  };
  const stepDone = (i) => {
    if (i === 0) return !!p.video;
    if (i === 1) return !!p.processed;
    if (i === 7) return p.refs.files.length + p.refs.links.length > 0;
    if (i === 8) return !!p.finalVersion;
    return p.visited.includes(i);
  };
  function paintSteps() {
    $('#reel-name').textContent = p.name;
    $('#steps').innerHTML = STEPS.map(([, name], i) => `<button class="step ${i === p.step ? 'on' : ''} ${stepDone(i) ? 'done' : ''}" role="tab" aria-selected="${i === p.step}" data-step="${i}">
      <small>${String(i + 1).padStart(2, '0')}</small><b>${name}</b><span>${esc(stepNote(i))}</span><i class="tick" aria-hidden="true">${stepDone(i) ? '✓' : ''}</i></button>`).join('');
    $('#status-text').textContent = job ? job.stage
      : !p.video ? 'Mande a gravação para começar.'
      : p.finalVersion ? `Versão ${p.finalVersion} aprovada como final.`
      : p.versions?.length ? 'Versão renderizada: veja a prévia, peça ajustes ou aprove como final.'
      : p.plan ? 'Planta pronta: aprove card a card ou tudo de uma vez.'
      : 'Vídeo recebido. Decida se ele precisa de corte.';
    $('#produce').textContent = p.plan || p.versions?.length ? 'Produzir de novo' : 'Produzir o reel';
    $('#produce').disabled = !!job || !p.video;
  }
  $('#steps').onclick = (e) => {
    const b = e.target.closest('[data-step]');
    if (b) goStep(+b.dataset.step);
  };
  const goStep = (i) => {
    const visited = p.visited.includes(i) ? p.visited : [...p.visited, i];
    patch({ step: i, visited });
    paintPanel();
    $('#panel').scrollIntoView({ block: 'nearest' });
  };

  // ---- Step panels ----

  const STEP_PANELS = [panelVideo, panelCut, panelStyle, panelFonts, panelColors, panelGrade, panelSound, panelRefs, panelDelivery];
  function paintPanel() {
    const panel = $('#panel');
    panel.replaceChildren();
    STEP_PANELS[p.step](panel);
  }
  const head = (title, lead, i = p.step) => `<div class="panel-eyebrow">Etapa ${String(i + 1).padStart(2, '0')} · ${STEPS[i][1]}</div><h2>${title}</h2><p class="panel-lead">${lead}</p>`;
  const nextBtn = (label, id = 'next') => `<button class="btn" id="${id}" style="margin-top:14px">${label} →</button>`;
  const wireNext = (panel, step, id = 'next') => { const b = panel.querySelector('#' + id); if (b) b.onclick = () => goStep(step); };

  function panelVideo(panel) {
    panel.innerHTML = head('Mande a gravação', 'Arraste o arquivo do seu reel. Pode ser vertical ou horizontal: o estúdio recorta em 9:16. Fica tudo no seu computador, na pasta do projeto.') + `
      ${dropHtml(p.video ? 'Trocar o vídeo' : 'Arraste o vídeo aqui', 'ou clique para escolher · mp4, mov, webm')}
      <p class="faint" style="text-align:center;font-size:10.5px;margin:10px 0 6px">ou cole o caminho de um arquivo que já está no computador</p>
      <div class="row"><input class="input" id="path" placeholder="C:\\caminho\\da\\pasta\\reel.mp4" aria-label="Caminho do vídeo"><button class="btn ghost" id="use-path">Usar este</button></div>
      <div class="rule-title">Quem aparece no vídeo</div>
      <div class="grid-2"><label class="field">Nome<input class="input" id="pn" value="${esc(p.person.name)}" placeholder="Como você assina"></label>
      <label class="field">@ no Instagram<input class="input" id="ph" value="${esc(p.person.handle)}" placeholder="@seuperfil"></label></div>
      <p class="faint" style="font-size:10.5px;margin-top:6px">Entra nos cartões de perfil e no CTA quando o estilo pede. Nenhum outro nome aparece no vídeo.</p>
      ${nextBtn('Continuar para o corte')}`;
    const attach = (next) => { p = next; previewVersion = null; paintAll(); toast('Vídeo recebido.'); };
    dropzone(panel.querySelector('.drop'), {
      accept: 'video/*,.mkv',
      onFiles: async ([f]) => { toast('Enviando o vídeo…'); attach(await api(`/api/reels/${p.id}/video?name=${encodeURIComponent(f.name)}`, { method: 'POST', raw: f })); },
    });
    panel.querySelector('#use-path').onclick = async () => {
      try { attach(await api(`/api/reels/${p.id}/video-path`, { method: 'POST', body: { path: panel.querySelector('#path').value } })); } catch (e) { toastErr(e); }
    };
    const person = () => patch({ person: { name: panel.querySelector('#pn').value, handle: panel.querySelector('#ph').value } });
    panel.querySelector('#pn').onchange = person;
    panel.querySelector('#ph').onchange = person;
    wireNext(panel, 1);
  }

  const toggleRow = (id, on, title, onText, offText) => `<div class="toggle-row ${on ? 'on' : ''}"><button class="switch" role="switch" aria-checked="${on}" aria-label="${esc(title)}" id="${id}"><i></i></button><div><b>${title}</b><small>${on ? onText : offText}</small></div></div>`;

  function panelCut(panel) {
    panel.innerHTML = head('Esse vídeo precisa de corte? E o som, precisa de tratamento?', 'O corte tira as pausas e deixa só a fala. O tratamento de áudio tira o ruído de fundo, acalma os picos e deixa a voz num volume certo e constante, antes de qualquer estilo. Cada um liga e desliga separado.') + `
      <div class="stack">
        ${toggleRow('t-cut', p.cut, 'Cortar o vídeo', 'Ligado: a gravação bruta passa pelo corte antes da edição.', 'Desligado: o vídeo entra inteiro.')}
        ${toggleRow('t-audio', p.audio, 'Tratar o áudio', 'Ligado: a voz é tratada logo depois do corte.', 'Desligado: fica o som original.')}
      </div>
      <div class="grid-3" style="margin-top:10px">
        <div class="note-box"><code>corte · o que sai</code><b>Pausas e respirações</b><p>Silêncios acima de 0,4 s saem, com folga de 80 ms para não comer o fim das palavras.</p></div>
        <div class="note-box"><code>áudio · o que sai</code><b>Ruído de fundo e picos</b><p>Passa-alta em 80 Hz, redução de ruído e compressão suave.</p></div>
        <div class="note-box"><code>áudio · o que fica</code><b>Voz pareja a -16 LUFS</b><p>Normalização da voz; o estilo fecha o reel a -14 LUFS na mixagem. O som original fica guardado.</p></div>
      </div>
      ${p.processed ? `<p class="chip ok" style="margin-top:12px">Cortado: ${p.processed.cuts} emendas, ${p.processed.removed} s removidos</p>` : ''}
      <div class="row" style="margin-top:14px;flex-wrap:wrap"><button class="btn" id="run" ${p.cut || p.audio ? '' : 'disabled'}>${p.processed ? 'Refazer o corte e o áudio' : 'Confirmar: cortar e tratar o áudio'}</button>
      <small class="faint">Leva alguns minutos. Enquanto roda, você já escolhe o estilo, as fontes e as cores.</small></div>`;
    panel.querySelector('#t-cut').onclick = async () => { await patch({ cut: !p.cut, processed: null }); paintPanel(); };
    panel.querySelector('#t-audio').onclick = async () => { await patch({ audio: !p.audio, processed: null }); paintPanel(); };
    panel.querySelector('#run').onclick = async () => {
      try {
        await patch({ processed: null });
        trackJob(await api(`/api/reels/${p.id}/process`, { method: 'POST' }));
      } catch (e) { toastErr(e); }
    };
  }

  const styleDemo = (id) => {
    const s = STYLES[id], c = s.native;
    return `<div class="style-demo" style="background:${c.bg};color:${c.text}">
      <div style="position:absolute;inset:0;display:grid;place-items:center;padding:6px;text-align:center;font:${s.heroStyle} ${s.heroWeight} 19px/1 '${s.fonts[0]}',sans-serif;${id === 'aura' ? `text-shadow:0 0 12px ${c.accent}` : ''}">${{ pulso: 'Cada frase', aura: 'assim', cristal: 'interface', flash: 'lançar' }[id]}</div>
      <div style="position:absolute;left:6px;right:6px;bottom:8px;text-align:center;font:700 8px 'Inter',sans-serif;background:${id === 'flash' ? c.accent : 'rgba(10,10,14,.85)'};color:#fff;padding:3px 5px;border-radius:5px">fica a legenda</div></div>`;
  };

  function panelStyle(panel) {
    STYLE_IDS.forEach((id) => STYLES[id].fonts.forEach((f) => loadFont(f)));
    panel.innerHTML = head('Escolha o motor da edição', 'O estilo define como se corta, como as telas nascem, como a legenda se move e como o som acompanha. Fonte, cores e cor da imagem você troca nas próximas etapas, em qualquer estilo.') + `
      <div class="grid-2">${STYLE_IDS.map((id, i) => {
        const s = STYLES[id];
        return `<button class="style-card ${p.style === id ? 'on' : ''}" data-style="${id}">
          ${styleDemo(id)}
          <div><small class="mono faint">${String(i + 1).padStart(2, '0')}</small><h3>${s.name}</h3><p>${s.summary}</p>
          <ul>${s.points.map((x) => `<li>${x}</li>`).join('')}</ul><p class="faint">${s.use}</p>
          <div class="swatches">${Object.values(s.native).map((c) => `<i style="background:${c}"></i>`).join('')}</div>
          <div class="tags">${s.tags.map((t) => `<span class="chip">${t}</span>`).join('')}<span class="chip">${s.pace}</span></div></div>
          <span class="chip tone">${s.tone}</span></button>`;
      }).join('')}</div>${nextBtn('Fontes')}`;
    panel.querySelectorAll('[data-style]').forEach((b) => { b.onclick = async () => { await patch({ style: b.dataset.style }); paintPanel(); }; });
    wireNext(panel, 3);
  }

  function panelFonts(panel) {
    FONTS.forEach(([name]) => loadFont(name));
    const s = STYLES[p.style];
    const list = (roleKey, sample) => {
      const chosen = p.fonts[roleKey];
      const nativeName = s.fonts[roleKey === 'hero' ? 0 : 1];
      const rows = FONTS.filter(([, cat]) => fontCat === 'todas' || cat === fontCat).map(([name, cat, url]) => `<button class="font-row ${chosen === name ? 'on' : ''}" data-role="${roleKey}" data-font="${esc(name)}"><span style="font-family:'${esc(name)}',serif">${sample}</span><small><b>${esc(name)}</b>${cat} · ${url.includes('fontshare') ? 'Fontshare' : 'Google'}</small></button>`).join('');
      return `<div><div class="row" style="justify-content:space-between;font-size:11px;font-weight:600;margin-bottom:6px"><span>${roleKey === 'hero' ? 'Destaque' : 'Texto'}</span><small class="faint" style="font-weight:400">${esc(chosen || nativeName)}</small></div>
        <div class="font-list"><button class="font-row ${!chosen ? 'on' : ''}" data-role="${roleKey}" data-font=""><span style="font-family:'${esc(nativeName)}',serif;${roleKey === 'hero' ? `font-style:${s.heroStyle}` : ''}">${esc(nativeName)}</span><small><b>Nativa do estilo</b></small></button>${rows}</div></div>`;
    };
    panel.innerHTML = head('Fonte de destaque e fonte de texto', 'Destaque é a palavra-herói, o título, a palavra-código. Texto é a legenda e os textos de apoio. Cada estilo vem com as fontes nativas; troque à vontade.') + `
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;margin-bottom:12px"><div class="row" style="flex-wrap:wrap">${FONT_CATS.map((c) => `<button class="chip ${fontCat === c ? 'on' : ''}" data-cat="${c}">${c}</button>`).join('')}</div><button class="btn ghost sm" id="reset-fonts">Voltar às nativas</button></div>
      <div class="font-cols">${list('hero', 'Palavra-herói')}${list('text', 'Assim fica a legenda')}</div>${nextBtn('Cores')}`;
    panel.querySelectorAll('[data-cat]').forEach((b) => { b.onclick = () => { fontCat = b.dataset.cat; paintPanel(); }; });
    panel.querySelectorAll('[data-font]').forEach((b) => { b.onclick = async () => { await patch({ fonts: { ...p.fonts, [b.dataset.role]: b.dataset.font || null } }); paintPanel(); }; });
    panel.querySelector('#reset-fonts').onclick = async () => { await patch({ fonts: { hero: null, text: null } }); paintPanel(); };
    wireNext(panel, 4);
  }

  const paletteCard = (name, colors, about, on, attr = '') => `<button class="palette-card ${on ? 'on' : ''}" ${attr}>
    <div class="pal-demo" style="background:${colors.bg}"><span style="background:${colors.support};color:${contrast(colors.text, colors.support) >= contrast(colors.bg, colors.support) ? colors.text : colors.bg}">legenda</span><span style="background:${colors.accent};color:${colors.bg}">Aa</span><i style="background:${colors.accent2}"></i></div>
    <div class="pal-name"><span>${esc(name)}</span><small>${contrast(colors.text, colors.bg)}:1</small></div>${about ? `<small>${esc(about)}</small>` : ''}</button>`;

  function colorInputs() {
    const c = p.colors.custom || projectColors(p);
    return `<div class="grid-5">${ROLE_NAMES.map(([k, label]) => `<div class="role-color"><input type="color" value="${esc(c[k])}" data-color="${k}" aria-label="Cor de ${label}"><input class="input" value="${esc(c[k])}" data-hex="${k}" aria-label="Código de ${label}"><span>${label}</span></div>`).join('')}</div>`;
  }

  function contrastLine() {
    const c = projectColors(p), r = contrast(c.text, c.bg);
    const ok = r >= 4.5;
    return `<div class="contrast-line" style="margin-top:12px"><span class="chip ${ok ? 'ok' : 'warn'}">contraste texto/fundo ${r}:1</span>${ok ? 'Boa leitura em legenda e cards.' : 'Pouco contraste: troque o texto ou o fundo.'}</div>`;
  }

  function panelColors(panel) {
    const mode = p.colors.mode;
    const modes = [['native', 'Nativa do estilo', 'as cores da referência'], ['preset', 'Paleta pronta', 'escolha abaixo'], ['system', 'Meu design system', 'suba o arquivo'], ['custom', 'Paleta própria', 'cinco cores suas']];
    let body = '';
    if (mode === 'native') body = `<div class="grid-4" style="margin-top:10px">${paletteCard(`Nativa · ${STYLES[p.style].name}`, STYLES[p.style].native, '', true)}</div>`;
    if (mode === 'preset') body = `<div class="grid-4" style="margin-top:10px">${PALETTES.map((x) => paletteCard(x.name, x.colors, x.about, p.colors.palette === x.name, `data-pal="${esc(x.name)}"`)).join('')}</div>`;
    if (mode === 'system') body = `<div class="rule-title">Seu design system</div><p class="muted" style="font-size:11px;margin-bottom:8px">Suba um DESIGN.md, tokens.json, CSS ou qualquer arquivo com as cores da sua marca. O estúdio lê os códigos de cor; depois você diz qual cor faz cada papel.</p>${dropHtml('Arraste o arquivo do design system', 'md, json, css, txt')}<p class="faint" id="ds-file" style="font-size:10.5px;margin:6px 0">${esc(p.colors.systemFile || 'Nada ainda.')}</p><div class="rule-title">Qual cor faz cada papel</div>${colorInputs()}`;
    if (mode === 'custom') body = `<div class="rule-title">Suas cinco cores</div>${colorInputs()}`;
    panel.innerHTML = head('Paleta ou design system', 'Cinco papéis: fundo, texto, destaque, apoio e um segundo acento. A paleta pinta os gráficos e a legenda; o rosto continua natural.') + `
      <div class="grid-4">${modes.map(([id, a, b]) => `<button class="option ${mode === id ? 'on' : ''}" data-cmode="${id}"><b>${a}</b><small>${b}</small></button>`).join('')}</div>
      ${body}${contrastLine()}${nextBtn('Cor da imagem')}`;
    panel.querySelectorAll('[data-cmode]').forEach((b) => {
      b.onclick = async () => {
        const next = b.dataset.cmode;
        const custom = (next === 'system' || next === 'custom') && !p.colors.custom ? { ...projectColors(p) } : p.colors.custom;
        await patch({ colors: { ...p.colors, mode: next, custom } });
        paintPanel();
      };
    });
    panel.querySelectorAll('[data-pal]').forEach((b) => { b.onclick = async () => { await patch({ colors: { ...p.colors, palette: b.dataset.pal } }); paintPanel(); }; });
    const setColor = async (k, v) => {
      if (!/^#[0-9a-f]{6}$/i.test(v)) return toast('Use um código de cor como #1a2b3c.', true);
      await patch({ colors: { ...p.colors, custom: { ...p.colors.custom, [k]: v.toLowerCase() } } });
      paintPanel();
    };
    panel.querySelectorAll('[data-color]').forEach((n) => { n.onchange = () => setColor(n.dataset.color, n.value); });
    panel.querySelectorAll('[data-hex]').forEach((n) => { n.onchange = () => setColor(n.dataset.hex, n.value.trim()); });
    const drop = panel.querySelector('.drop');
    if (drop) dropzone(drop, {
      accept: '.md,.json,.css,.txt,.scss',
      onFiles: async ([f]) => {
        const found = colorsFromText(await f.text());
        if (!found) return toast('Não achei pelo menos duas cores em código hexadecimal nesse arquivo.', true);
        await patch({ colors: { ...p.colors, custom: found, systemFile: f.name } });
        toast('Cores lidas. Confira qual faz cada papel.');
        paintPanel();
      },
    });
    wireNext(panel, 5);
  }

  function panelGrade(panel) {
    const img = (id) => (p.thumb ? `<img src="${esc(p.thumb)}" alt="" style="filter:${gradeCss(id, p.grade.id === id ? p.grade.intensity : 60)}">` : '<span class="grade-none"></span>');
    panel.innerHTML = head('Color grading da câmera', 'Um filtro de cor só na sua imagem, nunca nos gráficos. Na intensidade padrão fica dentro do limite do rosto natural; os marcados como fortes pedem antes e depois aprovado.') + `
      <div class="grade-grid">${Object.entries(GRADES).map(([id, g]) => `<button class="grade-card ${p.grade.id === id ? 'on' : ''}" data-grade="${id}">${img(id)}<b>${g.name}</b><small>${g.about}</small>${g.strong ? '<em>FORTE · PEDE APROVAÇÃO</em>' : ''}</button>`).join('')}</div>
      <div class="slider-row"><label for="intensity">Intensidade</label><input id="intensity" type="range" min="0" max="100" step="5" value="${p.grade.intensity}"><output id="int-out">${p.grade.intensity}%</output></div>
      ${nextBtn('Som')}`;
    panel.querySelectorAll('[data-grade]').forEach((b) => { b.onclick = async () => { await patch({ grade: { ...p.grade, id: b.dataset.grade } }); paintPanel(); }; });
    const range = panel.querySelector('#intensity');
    range.oninput = () => {
      panel.querySelector('#int-out').textContent = range.value + '%';
      video.style.filter = gradeCss(p.grade.id, +range.value);
    };
    range.onchange = async () => { await patch({ grade: { ...p.grade, intensity: +range.value } }); paintPanel(); };
    wireNext(panel, 6);
  }

  function panelSound(panel) {
    const s = p.sound;
    panel.innerHTML = head('Música e efeitos sonoros', 'A voz é sempre a protagonista. A música entra bem abaixo dela, com ducking; os efeitos marcam cortes e entradas. Cada estilo tem um padrão; aqui você decide.') + `
      <div class="rule-title">Música de fundo</div>
      ${toggleRow('t-music', s.music, 'Com música', 'A trilha entra abaixo da voz e abaixa sozinha quando você fala.', 'Só a voz e os efeitos.')}
      ${s.music ? `<div class="grid-3" style="margin-top:8px">${LEVELS.map(([id, a, b]) => `<button class="option ${s.level === id ? 'on' : ''}" data-level="${id}"><b>${a}</b><small>${b}</small></button>`).join('')}</div>
      <p class="panel-eyebrow" style="margin:14px 0 6px">Sua trilha (opcional)</p>
      ${dropHtml(s.track ? `Trilha: ${s.track.split('/').pop()}` : 'Arraste um mp3 ou wav seu', s.track ? 'clique para trocar' : 'sem trilha própria, o estúdio sintetiza uma base simples no ritmo do estilo')}` : ''}
      <div class="rule-title">Efeitos sonoros</div>
      ${toggleRow('t-sfx', s.sfx, 'Com efeitos sonoros', 'Whoosh nas trocas de tela e nas entradas da legenda.', 'Sem efeitos.')}
      ${s.sfx ? `<div class="grid-3" style="margin-top:8px">${DENSITIES.map(([id, a, b]) => `<button class="option ${s.density === id ? 'on' : ''}" data-density="${id}"><b>${a}</b><small>${b}</small></button>`).join('')}</div>` : ''}
      ${nextBtn('Referências')}`;
    const setSound = async (c) => { await patch({ sound: { ...p.sound, ...c } }); paintPanel(); };
    panel.querySelector('#t-music').onclick = () => setSound({ music: !s.music });
    panel.querySelector('#t-sfx').onclick = () => setSound({ sfx: !s.sfx });
    panel.querySelectorAll('[data-level]').forEach((b) => { b.onclick = () => setSound({ level: b.dataset.level }); });
    panel.querySelectorAll('[data-density]').forEach((b) => { b.onclick = () => setSound({ density: b.dataset.density }); });
    const drop = panel.querySelector('.drop');
    if (drop) dropzone(drop, {
      accept: 'audio/*,.mp3,.wav,.m4a',
      onFiles: async ([f]) => {
        const info = await api(`/api/reels/${p.id}/asset?name=${encodeURIComponent(f.name)}`, { method: 'POST', raw: f });
        await setSound({ track: info.path });
      },
    });
    wireNext(panel, 7);
  }

  async function panelRefs(panel) {
    panel.innerHTML = head('Referências, logos e prints', 'Opcional. O agente lê seus links e usa os arquivos como material real da edição. Só entram imagens que você enviar: logos oficiais, prints do seu produto, fotos.') + `
      <div class="rule-title">Vídeo ou link de referência</div>
      <form class="row" id="link-form"><input class="input" id="link" type="url" placeholder="https://… link de um reel, vídeo ou página de referência" aria-label="Link de referência"><button class="btn ghost">Adicionar</button></form>
      <div class="stack" style="margin-top:6px">${p.refs.links.map((l, i) => `<div class="lib-row"><small style="overflow-wrap:anywhere">${esc(l)}</small><div class="row"><button class="btn danger sm" data-rm-link="${i}">Tirar</button></div></div>`).join('') || '<small class="faint">Nenhum link ainda.</small>'}</div>
      <div class="rule-title">Logos, prints, imagens e vídeos</div>
      ${dropHtml('Arraste os arquivos aqui', 'png, jpg, svg, pdf, mp4 · logos oficiais, prints do seu produto, fotos')}
      <div class="stack" style="margin-top:6px">${p.refs.files.map((f, i) => `<div class="lib-row">${f.kind === 'image' ? `<img src="${esc(f.url)}" alt="" style="width:30px;height:30px;object-fit:cover;border-radius:5px">` : ''}<b>${esc(f.name)}</b><div class="row"><button class="btn danger sm" data-rm-file="${i}">Tirar</button></div></div>`).join('') || HOLDER}</div>
      <div class="rule-title">Da biblioteca de reels</div>
      <p class="muted" style="font-size:11px;margin-bottom:8px">Aplique neste reel as escolhas de outro que ficou do jeito certo: estilo, fontes, cores, cor da imagem e som.</p>
      <div class="stack" id="lib">${HOLDER}</div>
      ${nextBtn('Entrega')}`;
    panel.querySelector('#link-form').onsubmit = async (e) => {
      e.preventDefault();
      const v = panel.querySelector('#link').value.trim();
      if (!v) return;
      await patch({ refs: { ...p.refs, links: [...p.refs.links, v] } });
      paintPanel();
    };
    panel.querySelectorAll('[data-rm-link]').forEach((b) => { b.onclick = async () => { await patch({ refs: { ...p.refs, links: p.refs.links.filter((_, i) => i !== +b.dataset.rmLink) } }); paintPanel(); }; });
    panel.querySelectorAll('[data-rm-file]').forEach((b) => { b.onclick = async () => { await patch({ refs: { ...p.refs, files: p.refs.files.filter((_, i) => i !== +b.dataset.rmFile) } }); paintPanel(); }; });
    dropzone(panel.querySelector('.drop'), {
      multiple: true, accept: FILE_ACCEPT,
      onFiles: async (files) => {
        const added = [];
        for (const f of files) added.push(await api(`/api/reels/${p.id}/asset?name=${encodeURIComponent(f.name)}`, { method: 'POST', raw: f }));
        await patch({ refs: { ...p.refs, files: [...p.refs.files, ...added] } });
        paintPanel();
      },
    });
    wireNext(panel, 8);
    const others = (await api('/api/reels')).filter((r) => r.id !== p.id && r.video);
    const lib = panel.querySelector('#lib');
    if (!lib) return;
    lib.innerHTML = others.map((r) => `<div class="lib-row"><div style="min-width:0"><b>${esc(r.name)}</b><small>${esc(STYLES[r.style].name)} · ${r.video.duration ? fmtTime(r.video.duration) : ''}</small></div><div class="row"><button class="btn sm" data-apply="${r.id}">Aplicar as escolhas</button></div></div>`).join('') || '<small class="faint">Nenhum outro reel ainda.</small>';
    lib.querySelectorAll('[data-apply]').forEach((b) => {
      b.onclick = async () => {
        const r = others.find((x) => x.id === b.dataset.apply);
        await patch({ style: r.style, fonts: r.fonts, colors: r.colors, grade: r.grade, sound: { ...r.sound, track: null } });
        toast(`Escolhas de “${r.name}” aplicadas.`);
        paintPanel();
      };
    });
  }

  function planCards() {
    const cards = p.plan?.cards || [];
    return `<div class="plan-grid">${cards.map((c, i) => `<article class="plan-card ${c.approved ? 'ok' : ''}" data-card="${c.id}">
      <div class="plan-thumb" data-thumb></div>
      <div class="plan-body"><div class="plan-meta"><span>P${i + 1} · ${c.layout}</span><span>${c.start.toFixed(2)}–${c.end.toFixed(2)} s</span></div>
        <q>${esc(c.quote)}</q><p>${esc(c.description)}</p></div>
      <div class="plan-actions"><button class="btn ghost sm" data-approve="${c.id}" style="${c.approved ? 'color:var(--ok);border-color:rgba(84,196,124,.5)' : ''}">${c.approved ? '✓ Aprovada' : 'Aprovar'}</button><button class="btn ghost sm" data-fix="${c.id}">Corrigir</button></div>
    </article>`).join('')}</div>`;
  }

  async function panelDelivery(panel) {
    const hasPlan = !!p.plan?.cards?.length;
    if (planStatus === null) planStatus = await api('/api/status').catch(() => ({}));
    const needsModel = !planStatus.whisper;
    const allApproved = hasPlan && p.plan.cards.every((c) => c.approved);
    panel.innerHTML = head('Aprove a planta antes do render', 'O agente monta a planta de telas e um card estático por tela. Você aprova card a card, pede correções num campo, ou aprova tudo sem alteração. Só depois o estúdio anima e renderiza. A versão final aparece aqui embaixo.') + `
      <div class="toggle-row" style="margin-bottom:8px"><b style="white-space:nowrap">Nome do reel</b><input class="input" id="name" value="${esc(p.name)}" aria-label="Nome do reel"><button class="btn ghost sm" id="save-name">Salvar nome</button></div>
      ${toggleRow('t-auto', p.auto, 'Aprovação automática', 'Ligada: o estúdio monta a planta e já parte para o render.', 'Desligada: o agente monta a planta com um card por tela e espera a sua aprovação antes de animar.')}
      ${needsModel ? `<div class="job-bar" style="margin-top:12px"><b>Falta o modelo de transcrição</b><span class="muted" style="font-size:11px">Para legendar, o estúdio transcreve a fala aqui no seu computador. O modelo Whisper small tem cerca de 490 MB e só precisa ser baixado uma vez, de huggingface.co.</span><div><button class="btn sm" id="dl-model">Baixar o modelo</button></div></div>` : ''}
      <div class="rule-title">Planta de telas${hasPlan ? ` · ${p.plan.cards.length}` : ''}</div>
      ${hasPlan ? planCards() : '<div class="contrast-line">Nenhuma planta ainda. Clique em Produzir o reel para começar.</div>'}
      ${hasPlan ? `<div style="margin-top:12px"><label class="field">Observação geral<textarea class="input" id="note" rows="2" placeholder="Observação geral sobre a planta (opcional)…">${esc(p.note || '')}</textarea></label>
      <div class="row" style="margin-top:8px;flex-wrap:wrap"><button class="btn" id="approve-all" ${job ? 'disabled' : ''}>${allApproved ? 'Renderizar' : 'Aprovar tudo sem alteração'}</button><button class="btn ghost" id="apply-note">Aplicar a observação</button></div></div>` : ''}
      <div class="rule-title">Versões renderizadas</div>
      <div class="stack">${(p.versions || []).map((v) => `<div class="lib-row"><button class="lib-play" data-play="${v.n}" aria-label="Ver versão ${v.n}">▶</button><div><b>Versão ${v.n}${p.finalVersion === v.n ? ' · final' : ''}</b><small>v${v.n} · ${fmtTime(v.duration)} · ${v.lufs ?? '?'} LUFS · ${v.screens} telas · ${v.sfx} SFX</small></div>
        <div class="row"><button class="btn ghost sm" data-play="${v.n}">Ver na prévia</button>${p.finalVersion === v.n ? `<a class="btn sm" href="${esc(v.url)}" download="${esc(p.name)}.mp4">Baixar</a>` : `<button class="btn sm" data-final="${v.n}">Aprovar como final</button>`}</div></div>`).join('') || '<small class="faint">Nenhuma versão renderizada ainda.</small>'}</div>
      <p class="faint" style="font-size:10.5px;margin-top:8px">Para pedir ajustes numa versão, escreva no prompt embaixo do vídeo.</p>`;

    panel.querySelector('#save-name').onclick = async () => { await patch({ name: panel.querySelector('#name').value.trim() || p.name }); toast('Nome salvo.'); };
    panel.querySelector('#t-auto').onclick = async () => { await patch({ auto: !p.auto }); paintPanel(); };
    const dl = panel.querySelector('#dl-model');
    if (dl) dl.onclick = async () => {
      try {
        const j = await api('/api/models/whisper', { method: 'POST' });
        trackJob(j, 'Baixando o modelo de transcrição', () => { planStatus = null; });
      } catch (e) { toastErr(e); }
    };
    panel.querySelectorAll('[data-card]').forEach((node) => {
      const card = p.plan.cards.find((c) => c.id === node.dataset.card);
      drawCardThumb(node.querySelector('[data-thumb]'), p, card);
    });
    panel.querySelectorAll('[data-approve]').forEach((b) => {
      b.onclick = async () => {
        const cards = p.plan.cards.map((c) => (c.id === b.dataset.approve ? { ...c, approved: !c.approved } : c));
        await patch({ plan: { ...p.plan, cards } });
        paintPanel();
      };
    });
    panel.querySelectorAll('[data-fix]').forEach((b) => {
      b.onclick = () => modal('Corrigir a tela', '<label class="field">O que mudar nesta tela?<textarea class="input" id="fix" rows="3"></textarea></label>', {
        confirm: 'Enviar correção',
        onConfirm: async (d) => {
          const note = d.querySelector('#fix').value.trim();
          if (!note) return false;
          p = await api(`/api/reels/${p.id}/revise`, { method: 'POST', body: { cardId: b.dataset.fix, note, model, effort } });
          paintAll();
        },
      });
    });
    const approve = panel.querySelector('#approve-all');
    if (approve) approve.onclick = async () => {
      try {
        const j = await api(`/api/reels/${p.id}/render`, { method: 'POST' });
        p = await api(`/api/reels/${p.id}`);
        paintAll();
        trackJob(j);
      } catch (e) { toastErr(e); }
    };
    const applyNote = panel.querySelector('#apply-note');
    if (applyNote) applyNote.onclick = () => sendChat(panel.querySelector('#note').value.trim());
    panel.querySelectorAll('[data-play]').forEach((b) => { b.onclick = () => showVersion(+b.dataset.play); });
    panel.querySelectorAll('[data-final]').forEach((b) => { b.onclick = async () => { await patch({ finalVersion: +b.dataset.final }); paintPanel(); toast('Aprovada como final.'); }; });
  }

  // ---- Jobs and chat ----

  function paintJob() {
    const host = $('#job');
    const stopBtn = $('#stop');
    stopBtn.hidden = !job;
    if (!job) { host.innerHTML = ''; return; }
    host.innerHTML = `<div class="job-bar"><div class="row"><span>${esc(job.stage)}</span><span class="mono faint">${Math.round(job.progress * 100)}%</span></div><div class="progress"><i style="width:${job.progress * 100}%"></i></div></div>`;
  }

  function trackJob(j, label, after) {
    job = { ...j, stage: label || j.stage };
    paintJob();
    paintSteps();
    pollJob(j, (u) => {
      if (!document.body.contains(video)) return;
      job = { ...u, stage: label || u.stage };
      paintJob();
      paintSteps();
    }).then(() => 'ok').catch((e) => { toast(e.message, true); return 'err'; }).then(async () => {
      job = null;
      if (!document.body.contains(video)) return;
      after?.();
      p = await api(`/api/reels/${p.id}`);
      segments = await api(`/api/reels/${p.id}/transcript`).catch(() => []);
      paintAll();
      // Auto-approval starts the render right after the plan job, on the server.
      if (p.auto && p.plan?.submitted && !(p.versions || []).length) toast('Render automático iniciado. O aviso chega no Inbox.');
    });
  }

  async function produce(brief) {
    try {
      const j = await api(`/api/reels/${p.id}/produce`, { method: 'POST', body: { brief, model, effort } });
      p = await api(`/api/reels/${p.id}`);
      paintAll();
      trackJob(j);
    } catch (e) {
      toastErr(e);
      if (/modelo de transcrição/.test(e.message)) goStep(8);
    }
  }

  async function sendChat(text) {
    if (!text) return;
    $('#send').disabled = true;
    $('#prompt').value = '';
    p.messages = [...(p.messages || []), { who: 'voce', text, at: Date.now() }];
    paintLog();
    try {
      p = await api(`/api/reels/${p.id}/chat`, { method: 'POST', body: { text, model, effort } });
      paintAll();
    } catch (e) { toastErr(e); }
    $('#send').disabled = false;
  }

  function paintLog() {
    const log = $('#log');
    const msgs = p.messages || [];
    log.innerHTML = msgs.map((m) => `<div class="msg ${m.who === 'voce' ? 'voce' : ''}">${esc(m.text)}<small>${m.who === 'voce' ? 'você' : 'estúdio'} · ${fmtClock(m.at)}</small></div>`).join('');
    log.hidden = !msgs.length;
    log.scrollTop = log.scrollHeight;
  }

  function paintAll() {
    paintSteps();
    paintPhone();
    paintPanel();
    paintLog();
    paintJob();
    requestAnimationFrame(fitOverlay);
  }

  $('#send').onclick = () => sendChat($('#prompt').value.trim());
  $('#prompt').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat($('#prompt').value.trim()); }
  });
  $('#produce').onclick = () => {
    const brief = $('#prompt').value.trim();
    $('#prompt').value = '';
    produce(brief);
  };
  $('#stop').onclick = () => { if (job) api(`/api/jobs/${job.id}/stop`, { method: 'POST' }).catch(toastErr); };
  $('#back').onclick = () => { cancelAnimationFrame(raf); showList(view).catch(toastErr); };
  $('#del').onclick = () => modal('Excluir este reel?', '<p class="muted">O vídeo e as versões saem da pasta do projeto. Isso não tem volta.</p>', {
    confirm: 'Excluir',
    onConfirm: async () => { await api(`/api/reels/${p.id}`, { method: 'DELETE' }); cancelAnimationFrame(raf); await showList(view); },
  });

  api(`/api/reels/${p.id}/transcript`).then((s) => { segments = s; rebuildStage(); }).catch(() => {});
  paintAll();
}
