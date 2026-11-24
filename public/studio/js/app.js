// Shell: hash router, icons, theme, connections and the voice assistant.
import { api, askAgent, connectHiggsfield, esc, modal, store, toast, toastErr } from './core.js';
import { mountHome } from './home.js';
import { mountAgenda, mountChat, mountInbox, mountMemory } from './workspace.js';
import { mountReels } from './reels.js';
import { mountCarousel } from './carousel.js';
import { mountStudio } from './studio.js';

const ICONS = {
  grid: '<rect x="3" y="11" width="4" height="9" rx="1"/><rect x="10" y="6" width="4" height="14" rx="1"/><rect x="17" y="3" width="4" height="17" rx="1"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  inbox: '<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 13h5l2 3h4l2-3h5"/>',
  mem: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-2 0-3 2-.5 3.5-.5A3.5 3.5 0 0 0 21 12a9 9 0 0 0-9-9z"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="10" r="1"/>',
  squares: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5v5l4-2.5z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v3"/>',
};
document.querySelectorAll('[data-ic]').forEach((n) => { n.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[n.dataset.ic]}</svg>`; });

const ROUTES = {
  home: ['Visão geral', mountHome], chat: ['Chat', mountChat], agenda: ['Agenda', mountAgenda], inbox: ['Inbox', mountInbox],
  memory: ['Memória', mountMemory], studio: ['Studio', mountStudio], carousel: ['Carrosséis', mountCarousel], reels: ['Reels', mountReels],
};

const view = document.getElementById('view');
let cleanup = null;

async function go() {
  const name = location.hash.slice(1).split('/')[0] || 'home';
  const key = ROUTES[name] ? name : 'home';
  const [title, mount] = ROUTES[key];
  cleanup?.();
  cleanup = null;
  document.getElementById('crumb-page').textContent = title;
  document.querySelector('.main').dataset.section = key;
  document.title = `${title} · Agent Design OS`;
  document.querySelectorAll('.side nav a').forEach((a) => {
    const on = a.dataset.route === key;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  view.scrollTop = 0;
  view.innerHTML = '';
  try { cleanup = (await mount(view)) || null; } catch (e) { toastErr(e); view.innerHTML = `<div class="page"><div class="empty">${esc(e.message)}</div></div>`; }
  refreshInbox();
}
window.addEventListener('hashchange', go);

export async function refreshInbox() {
  const items = await store.get('inbox', []).catch(() => []);
  const unread = items.filter((i) => !i.read).length;
  const badge = document.getElementById('inbox-badge');
  badge.hidden = !unread;
  badge.textContent = unread;
}

const saved = (() => { try { return localStorage.getItem('theme'); } catch { return null; } })();
if (saved) document.documentElement.dataset.theme = saved;
document.getElementById('theme-btn').onclick = () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch {}
};

export async function openConnections() {
  const s = await api('/api/status');
  const row = (name, ok, tip) => `<div class="list-row"><span><b>${name}</b><br><small>${tip}</small></span><span class="chip ${ok ? 'ok' : 'warn'}">${ok ? 'conectado' : 'não encontrado'}</span></div>`;
  const dlg = modal('Conexões', [
    `<div class="list-row"><span><b>Higgsfield</b><br><small>Gera imagem e vídeo no Studio com o saldo da sua conta.</small></span>${s.higgsfield ? '<span class="chip ok">conectado</span><button class="btn danger sm" id="hf-off">Desconectar</button>' : '<button class="btn sm" id="hf-on">Conectar</button>'}</div>`,
    row('Claude Code', s.claude, 'Escreve, planeja e conversa usando a sua conta.'),
    row('Codex', s.codex, 'Opcional. Por enquanto, só o uso aparece na Visão geral.'),
    row('FFmpeg', s.ffmpeg, 'Corta, trata o áudio e monta os vídeos.'),
    row('Chrome ou Edge', s.chrome, 'Exporta PNG, PDF e os gráficos em vídeo.'),
    row('Modelo de transcrição', s.whisper, 'Baixe na etapa Entrega de um reel, são cerca de 490 MB.'),
  ].join(''));
  const reopen = () => { dlg.close(); openConnections().catch(toastErr); };
  const on = dlg.querySelector('#hf-on'), off = dlg.querySelector('#hf-off');
  if (on) on.onclick = () => { dlg.close(); connectHiggsfield(() => openConnections().catch(toastErr)); };
  if (off) off.onclick = () => api('/api/higgsfield/connect', { method: 'DELETE' }).then(reopen).catch(toastErr);
}
document.getElementById('conn-btn').onclick = () => openConnections().catch(toastErr);

// --- Voice: browser speech recognition, Claude Code for the answer, browser speech synthesis ---
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const card = document.getElementById('voice-card');
const topBtn = document.getElementById('voice-top');
const stateText = document.getElementById('voice-state');
let voiceOn = false, recognizer = null, voiceAbort = null;

function setVoice(label, on) {
  voiceOn = on;
  stateText.innerHTML = `<i></i>${esc(label)}`;
  card.classList.toggle('on', on);
  topBtn.classList.toggle('on', on);
}

function stopVoice() {
  recognizer?.abort();
  voiceAbort?.abort();
  speechSynthesis.cancel();
  setVoice('Desligado', false);
}

function listen() {
  if (!voiceOn) return;
  recognizer = new Recognition();
  recognizer.lang = 'pt-BR';
  recognizer.interimResults = false;
  setVoice('Ouvindo', true);
  let heard = false;
  recognizer.onresult = async (e) => {
    heard = true;
    const said = e.results[0][0].transcript;
    setVoice('Pensando', true);
    voiceAbort = new AbortController();
    try {
      const reply = await askAgent({
        prompt: said, model: 'claude-sonnet-5-5', effort: 'low', signal: voiceAbort.signal,
        system: 'Você é a voz do Agent Design OS. Responda em português do Brasil, em até três frases curtas, sem markdown, porque sua resposta será falada.',
      });
      if (!voiceOn) return;
      setVoice('Falando', true);
      const speech = new SpeechSynthesisUtterance(reply);
      speech.lang = 'pt-BR';
      speech.onend = listen;
      speechSynthesis.speak(speech);
    } catch (err) {
      if (err.name !== 'AbortError') { toastErr(err); stopVoice(); }
    }
  };
  recognizer.onerror = (e) => {
    if (e.error === 'not-allowed') { toast('Permita o microfone no navegador para usar a voz.', true); stopVoice(); }
  };
  recognizer.onend = () => { if (!heard && voiceOn) listen(); };
  recognizer.start();
}

const toggleVoice = () => {
  if (!Recognition) return toast('Este navegador não tem reconhecimento de voz. Use o Chrome ou o Edge.', true);
  if (voiceOn) return stopVoice();
  setVoice('Ouvindo', true);
  listen();
};
card.onclick = toggleVoice;
topBtn.onclick = toggleVoice;

go();
