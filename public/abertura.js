/*
 * Abertura do site: uma gota de cromo líquido se divide em três e vira o "2x7" enquanto a
 * página carrega. A linha de luz no chão é o carregamento: cresce até as bordas e sobe polindo
 * as letras. No fim a câmera atravessa o "x" e o site aparece por dentro dele.
 * Roda antes do React (chamada no index.html), por isso é JavaScript puro e sem biblioteca.
 * Aparece uma vez por visita e ao recarregar. Não aparece nas propostas nem no painel.
 */
(() => {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches
  const interna = /^\/(p\/|proposta|orcamento|criar-orcamento|painel)/.test(location.pathname)
  let jaViu = false
  try { jaViu = !!sessionStorage.abertura; sessionStorage.abertura = 1 } catch { /* navegador sem armazenamento */ }
  const recarregou = performance.getEntriesByType('navigation')[0]?.type === 'reload'
  if (calmo || interna || (jaViu && !recarregou)) return

  const FORMAR = 2700 // tempo mínimo para o metal virar 2x7 (ms)
  const LIMITE = 6500 // internet ruim: com o site montado, não espera as imagens além disso (ms)
  const SAIDA = 1250
  const LETRAS = 'M100.6-30L57.2-24.4L57-26.4L192.4-31L192.4 0L14.4 0L14.4-25Q46.2-30.6 70.2-35.1Q94.2-39.6 110.1-43.5Q126-47.4 134-51.3Q142-55.2 142-59.8Q142-63 138.6-64.5Q135.2-66 126.3-66.6Q117.4-67.2 100.8-67.2Q79.6-67.2 68.8-63.9Q58-60.6 57-53.6L7-53.6Q7-68.4 17.8-79Q28.6-89.6 49.9-95.3Q71.2-101 102.6-101Q121.2-101 137.5-99.5Q153.8-98 166.2-94.2Q178.6-90.4 185.6-83.7Q192.6-77 192.6-66.6Q192.6-57.4 185.8-51.4Q179-45.4 166.6-41.6Q154.2-37.8 137.4-35.2Q120.6-32.6 100.6-30ZM325.8-98L384.6-98L304.6-40.4L255.4 0L196.6 0L277.8-60L325.8-98ZM277.2-38.2L196.6-98L255.4-98L305.8-61.4L388.6 0L329.8 0L277.2-38.2ZM556.8-60L396.6-60L396.6-98L599.2-98L599.2-60L498.2 30L432.8 30L551.4-74.2Z'

  const css = document.createElement('style')
  css.textContent = `
#abertura{position:fixed;inset:0;z-index:9999;background:#060607;color:#eceef1;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent}
#abertura.sai{background:none}
#root:has(~#abertura:not(.sai)) *{animation-play-state:paused!important}
#abertura canvas{position:absolute;inset:0;width:100%;height:100%}
#abertura svg{position:absolute;left:50%;top:50%;width:min(74vw,860px);transform:translate(-50%,-50%);transition:transform 1.1s cubic-bezier(.7,0,.8,.3)}
#abertura.sai svg{transform:translate(-50%,-50%) scale(6)}
#abertura.simples{transition:opacity .8s .3s}#abertura.simples.sai{opacity:0;background:#060607}
`
  document.head.append(css)

  const tela = document.createElement('section')
  tela.id = 'abertura'
  tela.setAttribute('role', 'progressbar')
  tela.setAttribute('aria-label', 'Carregando o site')
  tela.innerHTML = '<canvas></canvas>'
  document.body.append(tela)
  const raiz = document.getElementById('root')
  raiz.inert = true // teclado não entra no site antes de ele aparecer
  for (const ev of ['wheel', 'touchmove']) tela.addEventListener(ev, (e) => { e.preventDefault(); e.stopPropagation() }, { passive: false })

  /* ── carregamento de verdade: React montado + tudo baixado ── */
  let baixado = document.readyState === 'complete'
  addEventListener('load', () => { baixado = true })
  const alvo = (t) => (t > (raiz.childElementCount ? LIMITE : 15000) ? 1 : 0.35 + (raiz.childElementCount ? 0.35 : 0) + (baixado ? 0.3 : 0))
  let pular = false
  tela.addEventListener('click', () => { pular = true })
  const tecla = () => { pular = true }
  addEventListener('keydown', tecla)

  let k = 0 // quanto já se formou (0 a 1)
  let inicio = 0
  let antes = 0
  let cheio = 0
  let saindo = 0
  let cena = cromo(tela.querySelector('canvas'))
  let espera = 0
  if (!cena) simples()
  function simples() {
    // aparelho sem WebGL2 ou lento demais para ele: as letras em prata, enchendo da esquerda para a direita
    tela.classList.add('simples')
    tela.insertAdjacentHTML('afterbegin', `<svg viewBox="0 -106 606 142" aria-hidden="true"><defs><linearGradient id="ab-g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".48" stop-color="#8b9098"/><stop offset=".52" stop-color="#25282c"/><stop offset="1" stop-color="#d5d9df"/></linearGradient><clipPath id="ab-c"><rect y="-106" width="606" height="142" style="transform:scaleX(var(--k,0))"/></clipPath></defs><path d="${LETRAS}" fill="#1b1d20"/><path d="${LETRAS}" fill="url(#ab-g)" clip-path="url(#ab-c)"/></svg>`)
  }

  function quadro(agora) {
    if (cena && !inicio) {
      espera ||= agora
      const ok = cena.pronta()
      if (ok === null && agora - espera < 2500) return requestAnimationFrame(quadro)
      if (!ok) { cena.solta(); cena = null; simples() }
      else tela.style.background = 'none' // o desenho já cobre tudo; assim o site se pinta atrás e não engasga ao aparecer
    }
    inicio ||= agora
    const dt = Math.min(50, agora - (antes || agora))
    antes = agora
    const t = agora - inicio
    if (!cheio) {
      k = Math.min(alvo(t), k + dt / FORMAR)
      if (pular) k = Math.min(1, k + dt / 350)
      if (cena && !cena.temLetras()) k = Math.min(k, 0.42) // segue líquido até o desenho das letras chegar
      tela.setAttribute('aria-valuenow', Math.round(k * 100))
      tela.style.setProperty('--k', k)
      if (k >= 1) cheio = agora
    } else if (!saindo && agora - cheio > (pular ? 120 : 950)) {
      saindo = agora
      tela.classList.add('sai')
    }
    const z = saindo ? Math.min(1, (agora - saindo) / SAIDA) : 0
    cena?.pinta(t / 1000, k, cheio ? (agora - cheio) / 1000 : 0, z)
    if (z < 1) return requestAnimationFrame(quadro)
    cena?.solta()
    removeEventListener('keydown', tecla)
    raiz.inert = false
    tela.remove()
    css.remove()
  }
  requestAnimationFrame(quadro)

  /* ── CROMO: distância exata até a borda das letras + direção da borda, 2 pontos por unidade.
     Roda num Worker, por isso a função não usa nada de fora dela. ── */
  function mapa(letras) {
    const E = 2, L = 712 * E, A = 251 * E
    let seg = []
    let x = 0, y = 0, x0 = 0, y0 = 0
    const reta = (a, b) => { if (a !== x || b !== y) seg.push(x, y, a, b); x = a; y = b }
    for (const [, c, n] of letras.matchAll(/([MLQZ])([^MLQZ]*)/g)) {
      const v = (n.match(/-?[\d.]+/g) || []).map(Number)
      if (c === 'M') { [x, y] = v; x0 = x; y0 = y }
      if (c === 'L') reta(v[0], v[1])
      if (c === 'Z') reta(x0, y0)
      if (c === 'Q') { const a = x, b = y; for (let i = 1; i <= 8; i++) { const t = i / 8, u = 1 - t; reta(u * u * a + 2 * u * t * v[0] + t * t * v[2], u * u * b + 2 * u * t * v[1] + t * t * v[3]) } }
    }
    // a fonte sobrepõe peças: corta nos cruzamentos e joga fora o que ficou por dentro da letra
    const dentro = (px, py) => {
      let volta = 0
      for (let s = 0; s < seg.length; s += 4) {
        const ay = seg[s + 1], by = seg[s + 3] - ay
        if (ay <= py !== ay + by <= py && px < seg[s] + ((py - ay) / by) * (seg[s + 2] - seg[s])) volta += by > 0 ? 1 : -1
      }
      return volta !== 0
    }
    const borda = []
    for (let i = 0; i < seg.length; i += 4) {
      const ax = seg[i], ay = seg[i + 1], ux = seg[i + 2] - ax, uy = seg[i + 3] - ay, cortes = [0, 1]
      for (let j = 0; j < seg.length; j += 4) {
        const vx = seg[j + 2] - seg[j], vy = seg[j + 3] - seg[j + 1], den = ux * vy - uy * vx
        if (Math.abs(den) < 1e-9) continue
        const wx = seg[j] - ax, wy = seg[j + 1] - ay, a = (wx * vy - wy * vx) / den, b = (wx * uy - wy * ux) / den
        if (a > 0 && a < 1 && b >= 0 && b <= 1) cortes.push(a)
      }
      cortes.sort((a, b) => a - b)
      const tam = Math.hypot(ux, uy), nx = (-uy / tam) * 0.02, ny = (ux / tam) * 0.02
      for (let q = 1; q < cortes.length; q++) {
        const a = cortes[q - 1], b = cortes[q], h = (a + b) / 2, mx = ax + ux * h, my = ay + uy * h
        if (b - a > 1e-6 && dentro(mx + nx, my + ny) !== dentro(mx - nx, my - ny)) borda.push(ax + ux * a, ay + uy * a, ax + ux * b, ay + uy * b)
      }
    }
    let d = new Float32Array(L * A)
    for (let j = 0; j < A; j++) for (let i = 0; i < L; i++) {
      const px = (i + 0.5) / E - 53, py = (j + 0.5) / E - 161
      let m = 1e9, volta = 0
      for (let s = 0; s < borda.length; s += 4) {
        const ax = borda[s], ay = borda[s + 1], bx = borda[s + 2] - ax, by = borda[s + 3] - ay, qx = px - ax, qy = py - ay
        let h = (qx * bx + qy * by) / (bx * bx + by * by)
        h = h < 0 ? 0 : h > 1 ? 1 : h
        const ex = qx - bx * h, ey = qy - by * h, r = ex * ex + ey * ey
        if (r < m) m = r
        if (ay <= py !== ay + by <= py && qx < (qy / by) * bx) volta ^= 1
      }
      d[j * L + i] = ((volta ? -1 : 1) * Math.sqrt(m)) / 100
    }
    // média deslizante de raio r, 3 vezes em cada direção (quase um desfoque gaussiano)
    const alisa = (o, r) => {
      for (let v = 0; v < 3; v++) for (const [n, m, p, q] of [[A, L, 1, L], [L, A, L, 1]]) {
        const b = new Float32Array(o.length)
        for (let j = 0; j < n; j++) {
          const at = (i) => o[j * q + (i < 0 ? 0 : i >= m ? m - 1 : i) * p]
          let soma = 0
          for (let i = -r; i <= r; i++) soma += at(i)
          for (let i = 0; i < m; i++) { b[j * q + i * p] = soma / (2 * r + 1); soma += at(i + r + 1) - at(i - r) }
        }
        o = b
      }
      return o
    }
    // r = distância exata (contorno), gb = direção levemente alisada (reflexo), a = forma mole (enquanto é líquido)
    const leve = alisa(d, 3), mole = alisa(d, 9)
    const s = new Float32Array(L * A * 4)
    for (let i = 0; i < d.length; i++) {
      s[i * 4] = d[i]; s[i * 4 + 3] = mole[i]
      if (i >= L && i < d.length - L) { s[i * 4 + 1] = (leve[i + 1] - leve[i - 1]) * 25 * E; s[i * 4 + 2] = (leve[i - L] - leve[i + L]) * 25 * E }
    }
    return { L, A, s }
  }

  function cromo(cv) {
    const gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false })
    if (!gl) return null
    const FRAG = `#version 300 es
precision highp float;precision highp sampler2D;
uniform vec2 r;uniform vec2 m;uniform float t,k,f,z,esc;uniform sampler2D s;out vec4 cor;
// 1 unidade = 100 pontos da letra. O 2x7 mede 5,92 x 1,31 e o centro dele é o (0,0)
const float LISO=.82,PRONTO=.93; // daqui em diante é só letra: mais leve, dá para caprichar na nitidez
vec4 letra(vec2 p){
  vec2 q=vec2(p.x,-p.y)/vec2(7.12,2.51)+.5;
  vec2 b=max(abs(p)-vec2(3.55,1.245),0.);
  vec4 a=texture(s,clamp(q,.002,.998));
  return a+vec4(1.,0.,0.,1.)*length(b);
}
float une(float a,float b,float w){float h=max(w-abs(a-b),0.)/w;return min(a,b)-h*h*w*.25;}
float gota(vec2 p,vec2 r){return (length(p/r)-1.)*min(r.x,r.y);}
float solto(){return 1.-smoothstep(.5,1.,k);}
float metal(vec2 p){
  float l=solto();
  // ondas na superfície enquanto está derretido
  vec2 o=p+l*.05*vec2(sin(p.y*4.2+t*2.6)+sin(p.y*2.3-t*1.7),sin(p.x*3.1-t*2.2)+sin(p.x*1.7+t*1.9));
  // a gota se divide em três, uma para cada caractere
  float v=smoothstep(.1,.46,k),w=mix(.5,.22,v);
  vec2 r=mix(vec2(.6,.58+.03*sin(t*3.)),vec2(.74,.47),v);
  float d=gota(o-vec2(-2.03*v,.12),r);
  d=une(d,gota(o-vec2(-.11*v,.12+.05*v*sin(t*4.)),r),w);
  d=une(d,gota(o-vec2(1.95*v,.08),r),w);
  // respingos: giram em volta e caem dentro das gotas
  if(k<.71)for(int i=0;i<8;i++){
    float fi=float(i),a=fi*2.4+t*(.75+fi*.06),q=smoothstep(.1+fi*.04,.42+fi*.04,k);
    vec2 fim=vec2(-2.2+fi*.62,.12);
    vec2 c=mix(vec2(cos(a)*(1.25+fi*.24),sin(a)*(.62+.09*fi)),fim,q);
    d=une(d,length(o-c)-mix(.075+.035*sin(fi*5.),-.2,q*q),w);
  }
  // cada gota se molda no seu caractere: primeiro o 2, depois o x, depois o 7
  float m=smoothstep(0.,1.,clamp((k-.43-(p.x+3.)*.022)/(PRONTO-.13-.43),0.,1.));
  vec4 a=letra(o);
  return mix(d,mix(a.w,a.x,smoothstep(.72,PRONTO,k)),m);
}
float estudio(vec3 n,vec2 p){
  vec3 v=2.*n.z*n-vec3(0.,0.,1.);
  float y=v.y+p.y*.62+.07*sin(p.x*1.25+t*.55)+m.y*.28,x=v.x+p.x*.13-m.x*.55;
  float alto=mix(1.02,.34,smoothstep(0.,.85,y)),baixo=mix(.01,.66,smoothstep(-.05,-1.15,y));
  float c=mix(baixo,alto,smoothstep(-.018,.014,y));
  // duas luzes compridas de estúdio que andam devagar
  c+=.75*smoothstep(.13,.04,abs(x-.52*sin(t*.5)-.25))*smoothstep(-.4,.3,y);
  c+=.5*smoothstep(.07,.02,abs(x+.66+.2*sin(t*.37)));
  c-=.3*smoothstep(.1,.0,abs(y-.55-.1*sin(p.x*.8+t*.4)));
  return max(c,0.);
}
vec3 face(vec2 p,float px,float luz){ // luz, quanto cobre, distância
  float d;vec2 g=vec2(0.);
  if(k<PRONTO){
    d=metal(p);
    if(d>px*2.)return vec3(0.,0.,d);
    // perto do fim a direção vem do desenho da letra, que não tem serrilhado
    if(k<LISO){float e=max(.016,px);g=vec2(metal(p+vec2(e,0.))-d,metal(p+vec2(0.,e))-d)/e;}
    if(k>.64)g=mix(g,letra(p).yz,smoothstep(.64,LISO,k));
  }else{
    vec4 a=letra(p);d=a.x;
    if(d>px*2.)return vec3(0.,0.,d);
    g=a.yz;
  }
  float f1=smoothstep(.55,PRONTO,k),l=solto();
  float x=1.-clamp(-d/mix(.5,.17,f1),0.,1.);
  // líquido: volume redondo. Pronto: topo polido e borda arredondada
  float inclina=mix(x,x*x*(1.5-.52*x),f1);
  vec2 lado=g*inclina+l*.12*vec2(sin(p.y*5.+t*2.),cos(p.x*4.-t*1.6));
  vec3 n=normalize(vec3(lado,sqrt(max(.02,1.-min(.98,dot(lado,lado))))));
  float c=estudio(n,p);
  c+=.3*pow(x,5.)*(1.-f1);
  c+=1.3*exp(-pow((p.y-luz)*5.,2.))*step(.001,f);
  return vec3(c,smoothstep(px*.7,-px*.7,d),d);
}
bool perto;
vec4 ponto(vec2 frag){
  float ez=z*z*(2.2-1.2*z),zoom=mix(.93,1.,smoothstep(0.,1.,k))*exp(4.6*ez);
  float px=1./(esc*zoom);
  vec2 foco=vec2(-.105,.135)*smoothstep(0.,.35,z); // meio do "x"
  vec2 p=foco+(frag-.5*r)*px;
  float fundo=.022+.075*exp(-dot(p*vec2(.34,.75),p*vec2(.34,.75)))*(.45+.55*k);
  float chao=-.92,luz=mix(chao,1.5,smoothstep(0.,.75,f));
  // abaixo do piso aparece o reflexo, tremendo como água
  float piso=step(p.y,chao)*step(z,.0),fundura=chao-p.y;
  vec2 q=p;
  if(piso>.5)q=vec2(p.x+fundura*.07*sin(fundura*26.-t*3.)+.012*sin(p.y*60.+t*2.),2.*chao-p.y);
  // fora desta faixa não há metal: poupa a placa de vídeo
  vec3 a=vec3(0.,0.,1.);
  if(z>0.||(abs(p.x)<3.7&&p.y<1.45&&fundura<1.5))a=face(q,px*(1.+piso*2.),luz);
  perto=a.z<px*2.;
  float c=mix(fundo+a.x*a.y*.24*exp(-fundura*2.1)*(1.-smoothstep(.5,.9,f)),mix(fundo,a.x,a.y),1.-piso);
  // a linha de luz é o carregamento: nasce no meio e chega às bordas junto com o site
  float meia=.5*r.x*px*1.04*k,ponta=meia-abs(p.x),dy=abs(p.y-luz);
  float vivo=(1.-smoothstep(.35,.85,f))*(1.-a.y*(1.-piso));
  float traco=smoothstep(0.,.5,ponta)*.6+.4*step(0.,ponta);
  c+=vivo*traco*(.85*smoothstep(px*1.3,px*.2,dy)+.13*exp(-dy*16.));
  c+=vivo*(1.-smoothstep(0.,.05,f))*1.1*exp(-length(vec2(ponta*.6,p.y-luz))*34.)*smoothstep(0.,.03,k);
  c=c/(1.+max(c-.85,0.)*.55);
  // saída: por dentro das letras o metal vira janela; sobra só a borda polida
  float janela=smoothstep(.0,.05+26.*px*(1.+z*2.),-a.z)*smoothstep(.02,.3,z);
  float al=(1.-janela)*(1.-smoothstep(.86,1.,z));
  return vec4(clamp(vec3(c)*vec3(.965,.985,1.02),0.,1.)*al,al);
}
void main(){
  cor=ponto(gl_FragCoord.xy);
  if(k>=LISO&&perto){ // letra quase pronta: média de 4 pontos, sem serrilhado
    cor=vec4(0.);
    for(int i=0;i<4;i++){float a=float(i)*1.5708+.4636;cor+=.25*ponto(gl_FragCoord.xy+.395*vec2(cos(a),sin(a)));}
  }
  cor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.008*cor.a;
}`
    const prog = gl.createProgram()
    for (const [tipo, fonte] of [[gl.VERTEX_SHADER, '#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(tipo)
      gl.shaderSource(s, fonte); gl.compileShader(s); gl.attachShader(prog, s)
    }
    gl.bindAttribLocation(prog, 0, 'p')
    gl.linkProgram(prog)
    const segundoPlano = gl.getExtension('KHR_parallel_shader_compile')
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b)
    let letras = false
    const recebe = ({ L, A, s }) => { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, L, A, 0, gl.RGBA, gl.FLOAT, s); letras = true }
    recebe({ L: 1, A: 1, s: new Float32Array(4) })
    letras = false
    try {
      const url = URL.createObjectURL(new Blob([`const m=${mapa}(${JSON.stringify(LETRAS)});postMessage(m,[m.s.buffer])`], { type: 'text/javascript' }))
      const w = new Worker(url)
      w.onmessage = (e) => { recebe(e.data); w.terminate(); URL.revokeObjectURL(url) }
      w.onerror = () => recebe(mapa(LETRAS))
    } catch { recebe(mapa(LETRAS)) }
    let u = null

    const cheia = Math.min(2, devicePixelRatio || 1)
    let dens = cheia
    const mede = () => { cv.width = Math.round(innerWidth * dens); cv.height = Math.round(innerHeight * dens); gl.viewport(0, 0, cv.width, cv.height) }
    addEventListener('resize', mede)
    mede()
    let mx = 0, my = 0, ax = 0, ay = 0, ult = 0, lentos = 0, qtd = 0
    const mouse = (e) => { ax = e.clientX / innerWidth - 0.5; ay = 0.5 - e.clientY / innerHeight }
    addEventListener('pointermove', mouse)
    return {
      // null = ainda preparando; false = este aparelho não consegue
      pronta() {
        if (u) return true
        if (segundoPlano && !gl.getProgramParameter(prog, segundoPlano.COMPLETION_STATUS_KHR)) return null
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false
        gl.useProgram(prog)
        u = Object.fromEntries(['r', 'm', 't', 'k', 'f', 'z', 'esc'].map((n) => [n, gl.getUniformLocation(prog, n)]))
        return true
      },
      temLetras: () => letras,
      pinta(t, k, f, z) {
        // aparelho lento: menos pontos só enquanto está líquido; a letra pronta sai sempre na resolução cheia
        if (k >= 0.82) { if (dens !== cheia) { dens = cheia; mede() } }
        else if (ult) { if (t - ult > 0.03) lentos++; if (++qtd === 14) { if (lentos > 8 && dens > 0.6) { dens *= 0.7; mede() } lentos = qtd = 0 } }
        ult = t
        mx += (ax - mx) * 0.08; my += (ay - my) * 0.08
        gl.uniform2f(u.r, cv.width, cv.height)
        gl.uniform2f(u.m, mx, my)
        gl.uniform1f(u.t, t); gl.uniform1f(u.k, k); gl.uniform1f(u.f, f); gl.uniform1f(u.z, z)
        gl.uniform1f(u.esc, Math.min(cv.width * (innerWidth < 760 ? 0.86 : 0.66), 1150 * dens) / 5.92)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
      },
      solta() { removeEventListener('resize', mede); removeEventListener('pointermove', mouse); gl.getExtension('WEBGL_lose_context')?.loseContext() },
    }
  }
})()
