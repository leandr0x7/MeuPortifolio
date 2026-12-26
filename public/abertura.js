/*
 * Abertura do site: uma gota de cromo líquido vira o "2x7" enquanto a página carrega;
 * no fim a câmera atravessa o "x" e o site aparece por dentro dele.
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

  const FORMAR = 2400 // tempo mínimo para o metal virar 2x7 (ms)
  const LIMITE = 6500 // internet ruim: com o site montado, não espera as imagens além disso (ms)
  const SAIDA = 1250
  const LETRAS = 'M100.6-30L57.2-24.4L57-26.4L192.4-31L192.4 0L14.4 0L14.4-25Q46.2-30.6 70.2-35.1Q94.2-39.6 110.1-43.5Q126-47.4 134-51.3Q142-55.2 142-59.8Q142-63 138.6-64.5Q135.2-66 126.3-66.6Q117.4-67.2 100.8-67.2Q79.6-67.2 68.8-63.9Q58-60.6 57-53.6L7-53.6Q7-68.4 17.8-79Q28.6-89.6 49.9-95.3Q71.2-101 102.6-101Q121.2-101 137.5-99.5Q153.8-98 166.2-94.2Q178.6-90.4 185.6-83.7Q192.6-77 192.6-66.6Q192.6-57.4 185.8-51.4Q179-45.4 166.6-41.6Q154.2-37.8 137.4-35.2Q120.6-32.6 100.6-30ZM325.8-98L384.6-98L304.6-40.4L255.4 0L196.6 0L277.8-60L325.8-98ZM277.2-38.2L196.6-98L255.4-98L305.8-61.4L388.6 0L329.8 0L277.2-38.2ZM556.8-60L396.6-60L396.6-98L599.2-98L599.2-60L498.2 30L432.8 30L551.4-74.2Z'

  const css = document.createElement('style')
  css.textContent = `
#abertura{position:fixed;inset:0;z-index:9999;background:#060607;color:#eceef1;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent}
#abertura.sai{background:none}
#abertura canvas{position:absolute;inset:0;width:100%;height:100%}
#abertura svg{position:absolute;left:50%;top:50%;width:min(74vw,860px);transform:translate(-50%,-50%);transition:transform 1.1s cubic-bezier(.7,0,.8,.3)}
#abertura.sai svg{transform:translate(-50%,-50%) scale(6)}
#abertura.simples{transition:opacity .8s .3s}#abertura.simples.sai{opacity:0;background:#060607}
#abertura div{position:absolute;left:50%;bottom:max(7vh,34px);width:min(62vw,250px);transform:translateX(-50%);display:flex;justify-content:space-between;font:500 14px/1 Poppins,system-ui,sans-serif;color:#c5cad1;transition:opacity .3s;font-variant-numeric:tabular-nums}
#abertura div::before,#abertura div::after{content:"";position:absolute;left:0;top:-15px;width:100%;height:1px;background:#4a4e55}
#abertura div::after{background:linear-gradient(90deg,#8b9098,#fff);transform:scaleX(var(--k,0));transform-origin:0}
#abertura.pronto div{opacity:0}`
  document.head.append(css)

  const tela = document.createElement('section')
  tela.id = 'abertura'
  tela.setAttribute('role', 'progressbar')
  tela.setAttribute('aria-label', 'Carregando o site')
  tela.innerHTML = '<canvas></canvas><div aria-hidden="true"><span>Carregando</span><b style="font-weight:500">0%</b></div>'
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
  const numero = tela.querySelector('b')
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
    }
    inicio ||= agora
    const dt = Math.min(50, agora - (antes || agora))
    antes = agora
    const t = agora - inicio
    if (!cheio) {
      k = Math.min(alvo(t), k + dt / FORMAR)
      if (pular) k = Math.min(1, k + dt / 350)
      const v = Math.round(k * 100)
      if (numero.textContent !== v + '%') { numero.textContent = v + '%'; tela.setAttribute('aria-valuenow', v) }
      tela.style.setProperty('--k', k)
      if (k >= 1) { cheio = agora; tela.classList.add('pronto') }
    } else if (!saindo && agora - cheio > (pular ? 120 : 620)) {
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

  /* ── CROMO: um mapa de distância até a borda das letras permite derreter, juntar e dar volume ── */
  function mapa() {
    const L = 712, A = 251, M = 60 // 1 ponto por unidade da letra, com folga em volta
    const c = document.createElement('canvas')
    c.width = L; c.height = A
    const g = c.getContext('2d', { willReadFrequently: true })
    g.translate(M - 7, M + 101)
    g.fill(new Path2D(LETRAS))
    const px = g.getImageData(0, 0, L, A).data
    const longe = 1e9, fora = new Float64Array(L * A), dentro = new Float64Array(L * A)
    for (let i = 0; i < L * A; i++) {
      const a = px[i * 4 + 3] / 255
      fora[i] = a === 1 ? 0 : a === 0 ? longe : Math.max(0, 0.5 - a) ** 2
      dentro[i] = a === 1 ? longe : a === 0 ? 0 : Math.max(0, a - 0.5) ** 2
    }
    // distância exata em duas passadas (Felzenszwalb): colunas e depois linhas
    const n = Math.max(L, A), f = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1)
    const linha = (d, ini, passo, tam) => {
      for (let q = 0; q < tam; q++) f[q] = d[ini + q * passo]
      let j = 0
      v[0] = 0; z[0] = -longe; z[1] = longe
      for (let q = 1; q < tam; q++) {
        let s
        do { const r = v[j]; s = (f[q] - f[r] + q * q - r * r) / (q - r) / 2 } while (s <= z[j] && --j > -1)
        j++; v[j] = q; z[j] = s; z[j + 1] = longe
      }
      j = 0
      for (let q = 0; q < tam; q++) { while (z[j + 1] < q) j++; const r = v[j]; d[ini + q * passo] = f[r] + (q - r) ** 2 }
    }
    for (const d of [fora, dentro]) { for (let x = 0; x < L; x++) linha(d, x, L, A); for (let y = 0; y < A; y++) linha(d, y * L, 1, L) }
    let s = Float32Array.from(fora, (d, i) => (Math.sqrt(d) - Math.sqrt(dentro[i])) / 100)
    // alisa um pouco: tira o vinco do meio do traço e o metal parece líquido
    for (let volta = 0; volta < 6; volta++) {
      for (const passo of [1, L]) {
        const o = s.slice()
        for (let i = passo * 2; i < s.length - passo * 2; i++) s[i] = (o[i - passo * 2] + o[i - passo] * 2 + o[i] * 3 + o[i + passo] * 2 + o[i + passo * 2]) / 9
      }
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
float letra(vec2 p){
  vec2 q=vec2(p.x,-p.y)/vec2(7.12,2.51)+.5;
  vec2 b=max(abs(vec2(p.x,p.y))-vec2(3.55,1.245),0.);
  return texture(s,clamp(q,.002,.998)).r+length(b);
}
float une(float a,float b,float w){float h=max(w-abs(a-b),0.)/w;return min(a,b)-h*h*w*.25;}
float metal(vec2 p){
  float solto=1.-smoothstep(.35,1.,k);
  // ondas na superfície enquanto está derretido
  vec2 o=p+solto*.05*vec2(sin(p.y*4.2+t*2.6)+sin(p.y*2.3-t*1.7),sin(p.x*3.1-t*2.2)+sin(p.x*1.7+t*1.9));
  float chega=smoothstep(0.,1.,k*2.1-.22-abs(p.x)*.2);
  float d=letra(mix(p,o,solto))+(1.-chega)*.42;
  // a gota do começo achata e escorre para os lados
  float v=smoothstep(.1,.8,k);
  float g=length(o/vec2(1.+v*4.6,1.-v*.3))-mix(.68+.03*sin(t*3.),-.22,v*v);
  float w=mix(.6,.03,smoothstep(.3,.95,k));
  d=une(d,g,w);
  // respingos: giram em volta e caem dentro das letras
  for(int i=0;i<8;i++){
    float fi=float(i),a=fi*2.4+t*(.75+fi*.06),q=smoothstep(.12+fi*.055,.5+fi*.055,k);
    vec2 fim=vec2(-2.4+fi*.69,.12*sin(fi*3.));
    vec2 c=mix(vec2(cos(a)*(1.25+fi*.24),sin(a)*(.62+.09*fi)),fim,q);
    d=une(d,length(o-c)-mix(.075+.035*sin(fi*5.),-.12,q*q),w);
  }
  return d;
}
float estudio(vec3 n,vec2 p){
  vec3 v=2.*n.z*n-vec3(0.,0.,1.);
  float y=v.y+p.y*.62+.07*sin(p.x*1.25+t*.55)+m.y*.28,x=v.x+p.x*.13-m.x*.55;
  float alto=mix(.98,.3,smoothstep(0.,.85,y)),baixo=mix(.015,.62,smoothstep(-.05,-1.15,y));
  float c=mix(baixo,alto,smoothstep(-.035,.03,y));
  // duas luzes compridas de estúdio que andam devagar
  c+=.75*smoothstep(.13,.02,abs(x-.52*sin(t*.5)-.25))*smoothstep(-.4,.3,y);
  c+=.5*smoothstep(.07,.01,abs(x+.66+.2*sin(t*.37)));
  c-=.3*smoothstep(.1,.0,abs(y-.55-.1*sin(p.x*.8+t*.4)));
  return max(c,0.);
}
vec3 face(vec2 p,float px){ // luz, quanto cobre, distância
  float d=metal(p);
  if(d>px*2.)return vec3(0.,0.,d);
  float e=max(.02,px*1.2);
  vec2 g=vec2(metal(p+vec2(e,0.))-d,metal(p+vec2(0.,e))-d)/e;
  float b=mix(.66,.15,smoothstep(.1,.7,k)),x=1.-clamp(-d/b,0.,1.);
  float solto=1.-smoothstep(.4,1.,k);
  vec2 lado=g*x+solto*.12*vec2(sin(p.y*5.+t*2.),cos(p.x*4.-t*1.6));
  vec3 n=normalize(vec3(lado,sqrt(max(.02,1.-min(.98,dot(lado,lado))))));
  float c=estudio(n,p);
  // brilho que varre as letras quando fecham
  float l=mix(-4.,4.5,clamp(f*1.7,0.,1.));
  c+=1.1*exp(-pow((p.x+p.y*.6-l)*1.9,2.))*step(.001,f);
  c+=.35*pow(x,5.);
  return vec3(c,smoothstep(px,-px,d),d);
}
void main(){
  float ez=z*z*(2.2-1.2*z),zoom=mix(.93,1.,smoothstep(0.,1.,k))*exp(4.6*ez);
  float px=1./(esc*zoom);
  vec2 foco=vec2(-.105,.135)*smoothstep(0.,.35,z); // meio do "x"
  vec2 p=foco+(gl_FragCoord.xy-.5*r)*px;
  float fundo=.024+.085*exp(-dot(p*vec2(.34,.75),p*vec2(.34,.75)))*(.45+.55*k);
  float chao=-.9;
  // abaixo do piso aparece o reflexo (some quando a câmera entra)
  float piso=step(p.y,chao)*step(z,.0);
  vec3 a=face(vec2(p.x,mix(p.y,2.*chao-p.y,piso)),px*(1.+piso*2.));
  float c=mix(fundo+a.x*a.y*.2*exp((p.y-chao)*1.9),mix(fundo,a.x,a.y),1.-piso);
  float raio=smoothstep(0.,.18,f)*exp(-f*3.4);
  c+=raio*(.9*exp(-abs(p.y-.1)*26.)*exp(-p.x*p.x*.12)+.12*exp(-dot(p,p)*.2));
  c=c/(1.+max(c-.8,0.)*.55);
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.018;
  // saída: por dentro das letras o metal vira janela; sobra só a borda polida
  float d=a.z,janela=smoothstep(.0,.05+26.*px*(1.+z*2.),-d)*smoothstep(.02,.3,z);
  float al=(1.-janela)*(1.-smoothstep(.86,1.,z));
  vec3 tom=clamp(vec3(c)*vec3(.965,.985,1.02),0.,1.);
  cor=vec4(tom*al,al);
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
    const { L, A, s } = mapa()
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, L, A, 0, gl.RED, gl.FLOAT, s)
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b)
    let u = null

    let dens = Math.min(2, devicePixelRatio || 1) * (innerWidth > 1700 ? 0.75 : 1)
    const mede = () => { cv.width = Math.round(innerWidth * dens); cv.height = Math.round(innerHeight * dens); gl.viewport(0, 0, cv.width, cv.height) }
    addEventListener('resize', mede)
    mede()
    let mx = 0, my = 0, ax = 0, ay = 0, ult = 0, soma = 0, qtd = 0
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
      pinta(t, k, f, z) {
        // aparelho lento: menos pontos na tela em vez de engasgar
        if (ult && z === 0) { soma += t - ult; if (++qtd === 14) { if (soma / qtd > 0.03 && dens > 0.6) { dens *= 0.65; mede() } soma = qtd = 0 } }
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
