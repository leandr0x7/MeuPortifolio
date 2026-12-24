/* O menu diz que as paletas do Arsenal têm a leitura testada: texto, texto suave e botão
   precisam de contraste 4,5 ou mais (padrão AA). Rode: node src/data/paletas.check.mjs */
import fs from 'node:fs'
const janela = {}
new Function('window', fs.readFileSync(new URL('../../public/arsenal/cores.js', import.meta.url), 'utf8'))(janela)
const lum = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const razao = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }
const ruins = janela.PALETAS.flatMap(([nome, , , [fundo, , texto, suave, primaria]]) => {
  const r = { texto: razao(texto, fundo), suave: razao(suave, fundo), botao: Math.max(razao(primaria, '#ffffff'), razao(primaria, '#000000')) }
  return Object.entries(r).filter(([, v]) => v < 4.5).map(([k, v]) => `${nome}: ${k} ${v.toFixed(2)}`)
})
if (ruins.length) { console.error(ruins.join('\n')); process.exit(1) }
console.log('paletas ok', janela.PALETAS.length, 'em', new Set(janela.PALETAS.map((p) => p[1])).size, 'nichos')
