// Draws one reel frame from time alone, so the live preview and the final render match.
import { STYLES, captionChunks, loadFont, projectColors, projectFonts } from './shared.js';

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (v) => 1 - (1 - clamp01(v)) ** 3;

// How each style brings an element in. d = seconds since the screen started.
const ENTER = {
  pulso: (d) => ({ opacity: clamp01(d / .08), transform: `translateY(${(1 - easeOut(d / .2)) * 40}px)` }),
  aura: (d) => ({ opacity: clamp01(d / .25), filter: `blur(${(1 - easeOut(d / .45)) * 28}px)`, transform: `scale(${1.08 - easeOut(d / .45) * .08})` }),
  cristal: (d) => ({ opacity: clamp01(d / .15), transform: `scale(${.94 + easeOut(d / .3) * .06})` }),
  flash: (d) => ({ opacity: 1, transform: `scale(${1.25 - easeOut(d / .12) * .25})` }),
};

function el(tag, styles = {}, text) {
  const node = document.createElement(tag);
  Object.assign(node.style, styles);
  if (text !== undefined) node.textContent = text;
  return node;
}

function heroNode(project, text, size) {
  const c = projectColors(project), f = projectFonts(project);
  const glow = project.style === 'aura' ? `0 0 70px ${c.accent}, 0 0 20px ${c.accent}` : 'none';
  return el('div', {
    fontFamily: `"${f.hero}", sans-serif`, fontStyle: f.heroStyle, fontWeight: f.heroWeight, fontSize: size + 'px',
    lineHeight: .98, letterSpacing: '-.02em', textAlign: 'center', textShadow: glow,
  }, text);
}

function mediaNode(project, card, height) {
  const file = (project.refs?.files || []).find((f) => f.name === card.media);
  if (!file) return null;
  if (file.kind === 'image') return el('img', { maxWidth: '100%', maxHeight: height + 'px', objectFit: 'contain', borderRadius: '24px', display: 'block' });
  return null;
}

function buildCard(project, card) {
  const c = projectColors(project), style = STYLES[project.style];
  const wrap = el('div', { position: 'absolute', inset: 0 });
  wrap.dataset.key = card.id;
  const animated = [];

  if (card.layout === 'L1') {
    const hero = heroNode(project, card.hero || card.title, style.heroSize);
    hero.style.color = project.style === 'flash' ? c.accent2 : c.text === '#141414' ? '#ffffff' : c.text;
    const box = el('div', { position: 'absolute', left: '60px', right: '60px', top: '980px', display: 'flex', justifyContent: 'center' });
    box.append(hero);
    wrap.append(box);
    animated.push(hero);
  } else {
    const panelH = card.layout === 'L2' ? 960 : 1920;
    const panel = el('div', {
      position: 'absolute', left: 0, right: 0, top: 0, height: panelH + 'px', background: c.bg, color: c.text,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '44px', padding: '110px 70px', boxSizing: 'border-box',
    });
    const heroText = card.title || card.hero;
    const hero = heroNode(project, heroText, Math.min(style.heroSize, heroText.length > 22 ? 92 : 124));
    hero.style.color = c.text;
    hero.style.textShadow = 'none';
    panel.append(hero);
    animated.push(hero);
    const media = mediaNode(project, card, panelH * .5);
    if (media) {
      const file = project.refs.files.find((f) => f.name === card.media);
      media.src = file.url;
      panel.append(media);
      animated.push(media);
    } else if (card.hero && card.title && card.hero !== card.title) {
      const tag = el('div', { background: c.accent, color: c.bg, padding: '14px 34px', borderRadius: '999px', fontWeight: 700, fontSize: '56px', fontFamily: `"${projectFonts(project).text}", sans-serif` }, card.hero);
      panel.append(tag);
      animated.push(tag);
    }
    wrap.append(panel);
  }
  wrap._animated = animated;
  return wrap;
}

function buildCaption(project, words) {
  const c = projectColors(project), f = projectFonts(project), id = project.style;
  const pill = id === 'pulso' || id === 'cristal';
  const node = el('div', {
    position: 'absolute', left: '50%', top: '1360px', transform: 'translateX(-50%)', maxWidth: '960px', width: 'max-content',
    fontFamily: `"${f.text}", sans-serif`, fontWeight: 700, fontSize: id === 'flash' ? '92px' : '58px', lineHeight: 1.15, textAlign: 'center',
    padding: pill || id === 'aura' ? '16px 34px' : 0, borderRadius: '26px', color: '#fff',
    background: id === 'aura' ? 'rgba(12,10,18,.62)' : pill ? 'rgba(10,10,14,.86)' : 'transparent',
    textShadow: pill || id === 'aura' ? 'none' : '0 3px 22px rgba(0,0,0,.8)',
  });
  words.forEach((w, i) => {
    const span = el('span', i === words.length - 1 && words.length > 1 ? { color: id === 'aura' && c.accent === '#a35be8' ? '#d4a9ff' : c.accent === c.bg ? '#fff' : c.accent } : {}, w);
    node.append(span, ' ');
  });
  return node;
}

export function createStage(host, project, segments) {
  const f = projectFonts(project);
  loadFont(f.hero, host.ownerDocument);
  loadFont(f.text, host.ownerDocument);
  host.replaceChildren();
  const stage = el('div', { position: 'absolute', left: 0, top: 0, width: '1080px', height: '1920px', transformOrigin: '0 0', overflow: 'hidden', pointerEvents: 'none' });
  const cardLayer = el('div', { position: 'absolute', inset: 0 });
  const captionLayer = el('div', { position: 'absolute', inset: 0 });
  stage.append(cardLayer, captionLayer);
  host.append(stage);

  const cards = project.plan?.cards || [];
  const chunks = captionChunks(segments, STYLES[project.style].capWords);
  const sample = !cards.length && !chunks.length;
  const enter = ENTER[project.style] || ENTER.aura;
  let cardKey = null, capKey = null;

  function seek(t) {
    let changed = false;
    const card = sample ? { id: 'sample', layout: 'L1', hero: 'assim', start: 0, end: 1e9 } : cards.find((c) => t >= c.start && t < c.end);
    const key = card?.id ?? null;
    if (key !== cardKey) {
      cardLayer.replaceChildren(...(card ? [buildCard(project, card)] : []));
      cardKey = key;
      changed = true;
    }
    if (card && !sample) {
      const d = t - card.start;
      if (d < .7) {
        changed = true;
        for (const node of cardLayer.firstChild?._animated || []) Object.assign(node.style, enter(d));
      }
    }
    const chunk = sample ? { start: 0, words: ['fica', 'a', 'legenda'] } : chunks.find((c) => t >= c.start && t < c.end);
    const hideCaption = card?.layout === 'L3';
    const newCap = chunk && !hideCaption ? chunk.start : null;
    if (newCap !== capKey) {
      captionLayer.replaceChildren(...(chunk && !hideCaption ? [buildCaption(project, chunk.words)] : []));
      capKey = newCap;
      changed = true;
    }
    return changed;
  }

  return { stage, seek, layoutAt: (t) => cards.find((c) => t >= c.start && t < c.end)?.layout || 'L1' };
}

// Static miniature of one plan card, used on the approval cards.
export function drawCardThumb(host, project, card) {
  host.replaceChildren();
  host.style.background = `center/cover url("${card.frame || ''}")`;
  const stage = el('div', { position: 'absolute', left: 0, top: 0, width: '1080px', height: '1920px', transformOrigin: '0 0', transform: `scale(${host.clientWidth / 1080})`, overflow: 'hidden' });
  const f = projectFonts(project);
  loadFont(f.hero);
  loadFont(f.text);
  if (card.layout === 'L2') {
    const face = el('div', { position: 'absolute', left: 0, top: '960px', width: '1080px', height: '960px', background: `0 -240px / 1080px 1920px url("${card.frame || ''}")` });
    stage.append(face);
  }
  stage.append(buildCard(project, card));
  host.append(stage);
}
