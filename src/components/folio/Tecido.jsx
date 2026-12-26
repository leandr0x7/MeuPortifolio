import { useEffect, useRef } from 'react'

/* Fundo de tecido em movimento (WebGL). Sem WebGL, fica o fundo liso do site. */
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FRAG = `precision highp float;
uniform vec2 r;uniform float t;
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 u=gl_FragCoord.xy/r.y;
  float d=u.y*1.25+u.x*.32;
  d+=.13*sin(u.x*1.7+t*.16)+.07*sin(u.x*3.9-u.y*2.1+t*.23);
  float dobra=.5+.5*sin(d*17.+1.4*sin(u.x*1.1-t*.12)+.9*sin(u.y*2.3+t*.1));
  dobra=pow(dobra,2.6)*(.65+.35*sin(u.x*1.3+u.y*2.+t*.14));
  vec3 c=mix(vec3(.026,.026,.028),vec3(.35,.36,.385),clamp(dobra,0.,1.));
  gl_FragColor=vec4(c+(rnd(gl_FragCoord.xy)-.5)*.055,1.);
}`

export default function Tecido() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    const gl = cv.getContext('webgl', { antialias: false })
    if (!gl) return
    const prog = gl.createProgram()
    for (const [tipo, fonte] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(tipo)
      gl.shaderSource(s, fonte)
      gl.compileShader(s)
      gl.attachShader(prog, s)
    }
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.bindAttribLocation(prog, 0, 'p')
    gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0)
    const r = gl.getUniformLocation(prog, 'r')
    const t = gl.getUniformLocation(prog, 't')

    const pintar = (ms) => {
      gl.uniform2f(r, cv.width, cv.height)
      gl.uniform1f(t, ms / 1000 + 20)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const medir = () => {
      cv.width = innerWidth
      cv.height = innerHeight
      gl.viewport(0, 0, cv.width, cv.height)
      pintar(performance.now())
    }
    medir()
    addEventListener('resize', medir)
    let id
    // atrás da abertura (public/abertura.js) fica parado, para não disputar a placa de vídeo
    const girar = (ms) => { if (!document.querySelector('#abertura:not(.sai)')) pintar(ms); id = requestAnimationFrame(girar) }
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) id = requestAnimationFrame(girar)
    return () => { cancelAnimationFrame(id); removeEventListener('resize', medir) }
  }, [])
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />
}
