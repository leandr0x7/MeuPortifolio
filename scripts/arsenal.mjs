/*
 * Prepara o Arsenal 2x7 para o site. Rode sempre que criar ou editar um elemento:
 *   node scripts/arsenal.mjs            (separa grátis de pago)
 *   node scripts/arsenal.mjs --videos   (também grava as prévias que faltam; precisa do Chrome e do ffmpeg)
 *   node scripts/arsenal.mjs --videos=id,id   (regrava só essas)
 *
 * A pasta de origem (abaixo) é a versão completa e continua fora do site.
 *   público: catálogo sem prompt/estudo dos pagos, HTML só dos grátis, vídeo de prévia dos pagos
 *   privado: arsenal-pago/conteudo.json, fora do git; envie por "Minha conta" no arsenal, logado como administrador
 */
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

const ORIGEM = process.env.ARSENAL_ORIGEM ?? path.join(os.homedir(), 'Documents/Claude/arsenal de templestes')
const PUBLICO = 'public/arsenal'
const html = (id) => path.join(ORIGEM, 'elements', `${id}.html`)

const window = {}
new Function('window', fs.readFileSync(path.join(ORIGEM, 'catalog.js'), 'utf8'))(window)
const todos = window.CATALOG
const pagos = todos.filter((e) => !e.free)

fs.mkdirSync('arsenal-pago', { recursive: true })
fs.writeFileSync('arsenal-pago/conteudo.json', JSON.stringify(pagos.map((e) => ({
  id: e.id, prompt: e.prompt, estudo: e.study, exercicio: e.try ?? null, codigo: fs.readFileSync(html(e.id), 'utf8'),
}))))

const vitrine = todos.map(({ prompt, study, try: exercicio, ...e }) => (e.free ? { ...e, prompt, study, try: exercicio } : e))
fs.writeFileSync(`${PUBLICO}/catalog.js`, `// Gerado por scripts/arsenal.mjs. Não edite aqui: edite a pasta de origem.\nwindow.CATALOG = ${JSON.stringify(vitrine, null, 1)}\n`)
fs.rmSync(`${PUBLICO}/elements`, { recursive: true, force: true })
fs.mkdirSync(`${PUBLICO}/elements`)
for (const e of todos.filter((e) => e.free)) fs.copyFileSync(html(e.id), `${PUBLICO}/elements/${e.id}.html`)
fs.copyFileSync('node_modules/@supabase/supabase-js/dist/umd/supabase.js', `${PUBLICO}/supabase.js`)

// trava: nada pago pode sobrar na pasta pública
const publicado = fs.readFileSync(`${PUBLICO}/catalog.js`, 'utf8')
for (const e of pagos) {
  if (fs.existsSync(`${PUBLICO}/elements/${e.id}.html`) || publicado.includes(JSON.stringify(e.prompt).slice(1, 200))) throw new Error(`conteúdo pago exposto: ${e.id}`)
}
console.log(`${todos.length - pagos.length} grátis publicados, ${pagos.length} pagos em arsenal-pago/conteudo.json`)

const previa = (id) => `${PUBLICO}/previas/${id}.mp4`
const arg = process.argv.find((a) => a.startsWith('--videos'))
const gravarVideos = !!arg
const soEstes = arg?.split('=')[1]?.split(',')
const faltam = soEstes ? todos.filter((e) => soEstes.includes(e.id)) : pagos.filter((e) => !fs.existsSync(previa(e.id)))
if (faltam.length && !gravarVideos) console.log('sem prévia (rode com --videos):', faltam.map((e) => e.id).join(', '))
if (faltam.length && gravarVideos) {
  const { chromium } = await import('playwright-core')
  fs.mkdirSync(`${PUBLICO}/previas`, { recursive: true })
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'arsenal-'))
  const browser = await chromium.launch({ channel: 'chrome' })
  const tamanho = { width: 1280, height: 800 }
  // O movimento roda dentro da página (requestAnimationFrame), senão a gravação sai travada.
  // Padrão: rola a página inteira; se ela não rola, passeia o mouse. GESTOS = efeitos que pedem algo certo.
  const mexer = (page, alvo) => page.evaluate((alvo) => new Promise((fim) => {
    const doc = document.documentElement, sobra = doc.scrollHeight - innerHeight, t0 = performance.now()
    doc.style.scrollBehavior = 'auto'
    const caixa = alvo && document.querySelector(alvo).getBoundingClientRect()
    const passo = (t) => {
      const k = Math.min((t - t0) / 5200, 1), volta = 0.5 - 0.5 * Math.cos(k * Math.PI * 2)
      if (!alvo && sobra > 60) scrollTo(0, sobra * (0.5 - 0.5 * Math.cos(k * Math.PI)))
      else {
        const x = caixa ? caixa.x + caixa.width * (0.04 + 0.92 * volta) : innerWidth * (0.14 + 0.72 * volta)
        const y = caixa ? caixa.y + caixa.height / 2 : innerHeight * (0.42 + 0.14 * Math.sin(k * Math.PI * 4))
        const el = document.elementFromPoint(x, y) ?? document.body
        for (const tipo of ['pointermove', 'mousemove']) el.dispatchEvent(new PointerEvent(tipo, { clientX: x, clientY: y, bubbles: true, pointerType: 'mouse' }))
      }
      k < 1 ? requestAnimationFrame(passo) : fim()
    }
    requestAnimationFrame(passo)
  }), alvo)
  const GESTOS = {
    'cursor-reveal': (page) => mexer(page, 'body'),
    'dock-magnify': (page) => mexer(page, '#dock'),
    'carousel-coverflow': async (page) => {
      await page.focus('#stage')
      for (const k of ['Right', 'Right', 'Right', 'Left', 'Left', 'Left']) { await page.keyboard.press('Arrow' + k); await page.waitForTimeout(850) }
    },
    'page-transition': async (page) => {
      for (const l of ['Projetos', 'Contato', 'Início']) { await page.click(`#links >> text=${l}`); await page.waitForTimeout(2600) }
    },
  }
  const gravar = async (e) => {
    const ctx = await browser.newContext({ viewport: tamanho, recordVideo: { dir: tmp, size: tamanho } })
    const page = await ctx.newPage()
    const t0 = Date.now()
    await page.goto(pathToFileURL(html(e.id)).href, { waitUntil: 'load' })
    const gesto = GESTOS[e.id]
    let inicio = (Date.now() - t0) / 1000 + 0.9 // sem gesto, a entrada da página faz parte da prévia
    await page.waitForTimeout(gesto ? 2600 : 1800)
    if (gesto) inicio = (Date.now() - t0) / 1000
    await (gesto ?? mexer)(page)
    await page.waitForTimeout(400)
    const video = page.video()
    await ctx.close()
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-ss', String(inicio), '-i', await video.path(), '-t', '7', '-an', '-vf', 'scale=960:-2,fps=24', '-c:v', 'libx264', '-crf', '30', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', previa(e.id)])
    console.log('prévia', e.id)
  }
  const fila = [...faltam]
  await Promise.all(Array.from({ length: 2 }, async () => { while (fila.length) await gravar(fila.shift()) }))
  await browser.close()
  fs.rmSync(tmp, { recursive: true, force: true })
}
