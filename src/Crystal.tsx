import { useEffect, useRef } from 'react'

// A twisted, elliptical tube sampled as a single triangle strip.
const vertex = (rows: number, segments: number) => `#version 300 es
const int stripSize = 2 * (${segments} + 1);
uniform vec2 viewport;
uniform vec2 pointer;
uniform float time;
uniform float travel;
out vec3 normal;
out vec3 world;
out vec2 uv;
mat2 turn(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
vec3 surface(float u,float v) {
  float a=u+time*.13;
  float r=1.03+.09*sin(3.*a+.6)+.06*cos(2.*a);
  float thickness=1.+.21*sin(3.*a-1.);
  vec2 section=turn(1.5*u+.46*sin(2.*u)+time*.3+.8)*vec2(.39*cos(v),.14*sin(v))*thickness;
  vec3 p=vec3((r+section.x)*vec2(cos(u),sin(u)),section.y+.25*sin(2.*a+.7));
  p.yz=turn(.32+pointer.y*.12+.13*sin(time*.27)+travel*.7)*p.yz;
  p.xz=turn(.12+pointer.x*.18)*p.xz;
  p.xy=turn(.36+travel*1.6)*p.xy;
  return p;
}
void main() {
  int row=gl_VertexID/stripSize;
  int i=gl_VertexID%stripSize;
  uv=vec2(float(row+i%2)/${rows}., float(i/2)/${segments}.)*6.2831853;
  float u=uv.x,v=uv.y;
  world=surface(u,v);
  normal=normalize(cross(surface(u+.001,v)-surface(u-.001,v),surface(u,v+.001)-surface(u,v-.001)));
  float aspect=viewport.x/viewport.y;
  vec2 size=vec2(.85,1.09);
  if(aspect<1.) size=vec2(1.19,.84);
  size*=1.+travel*travel*2.7;
  gl_Position=vec4(world.xy*size,-world.z*.32,1.-world.z*.18);
}`

const fragment = `#version 300 es
precision highp float;
in vec3 normal;
in vec3 world;
in vec2 uv;
out vec4 color;
float band(float x,float width) { return width*width/(x*x+width*width); }
vec3 studio(vec3 d) {
  float t=d.y+.32*d.x+.15*sin(d.z*5.+world.y*3.);
  vec3 c=vec3(.014,.029,.094);
  c+=vec3(.035,.18,.64)*band(t+.28,.23);
  c+=vec3(.30,.19,.68)*band(t-.44,.18);
  c+=vec3(.29,.83,1.)*band(t+.5,.039);
  c+=vec3(.8,.87,1.)*band(t-.58,.026);
  c+=vec3(.52,.38,1.)*band(t-.51,.012);
  c+=vec3(.36,.54,1.)*band(d.x+.48*d.z+.41,.11);
  c+=vec3(.86,.95,1.)*band(d.x+d.z*.62-.65,.022);
  return c;
}
void main() {
  vec3 v=normalize(vec3(0.,0.,5.)-world);
  vec3 n=normalize(normal);
  if(dot(n,v)<0.) n=-n;
  float f=1.-dot(n,v);
  vec3 r=reflect(-v,n);
  vec3 b=refract(-v,n,.71);
  vec3 c=studio(r)*(.43+.52*f);
  vec3 inside=normalize(b+world*.51);
  c+=studio(inside)*.62;
  c+=vec3(.18,.48,.96)*pow(f,2.)+vec3(.87,.97,1.)*pow(f,12.);
  float edge=sin(uv.y+.9*sin(uv.x*3.));
  c+=vec3(.3,.6,1.)*band(edge,.046)*.52;
  c+=vec3(.48,.43,.98)*band(edge-.09,.012)*.51;
  c*=.77+.22*sin(uv.x*3.+uv.y);
  color=vec4(c,1.);
}`

function createScene(canvas: HTMLCanvasElement, touch: boolean) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!gl) return
  const rows = touch ? 160 : 260
  const segments = touch ? 64 : 108
  const vertexCount = 2 * (segments + 1) * rows
  const program = gl.createProgram()
  if (!program) return
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex(rows, segments)], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)
    if (!shader) return
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return
  }
  gl.useProgram(program)
  gl.enable(gl.DEPTH_TEST)
  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const time = uniform('time'), travel = uniform('travel'), pointer = uniform('pointer')
  const viewport = uniform('viewport')
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    const ratio = Math.min(devicePixelRatio, touch ? 1 : 1.5, Math.sqrt(1700000 / Math.max(1,w*h)))
    canvas.width = Math.round(w * ratio)
    canvas.height = Math.round(h * ratio)
    gl.viewport(0,0,canvas.width,canvas.height)
    gl.uniform2f(viewport,w,h)
  }
  return {
    resize,
    draw(t: number, progress: number, x: number, y: number) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.uniform1f(time,t)
      gl.uniform1f(travel,progress)
      gl.uniform2f(pointer,x,y)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, vertexCount)
    },
    dispose: () => gl.deleteProgram(program),
  }
}

export function Crystal({ paused, touch, unavailable }: { paused: boolean; touch: boolean; unavailable: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0)
  useEffect(() => {
    const node = canvas.current
    if (!node) return
    if (paused) {
      node.classList.remove('ready')
      return
    }
    const scene = createScene(node, touch)
    if (!scene) return unavailable()
    let frame = 0, last = 0, x = 0, y = 0, targetX = 0, targetY = 0
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      targetX = 2*e.clientX/innerWidth-1
      targetY = 2*e.clientY/innerHeight-1
    }
    const render = (now: number) => {
      frame = requestAnimationFrame(render)
      if (now-last < 30) return
      elapsed.current += Math.min(60, now-last)/1000
      last = now
      x += (targetX-x)*.1
      y += (targetY-y)*.1
      scene.draw(elapsed.current, touch ? 0 : Math.min(1, scrollY / innerHeight), x, y)
      node.classList.add('ready')
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }
    let visible = false
    let idleTimer: number | undefined
    const resume = () => {
      idleTimer = undefined
      if (visible && !frame) frame = requestAnimationFrame(render)
    }
    // Keep the last frame on screen during touch scrolling and momentum.
    const scroll = () => {
      if (!visible) return
      stop()
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(resume, 180)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!visible) stop()
      else if (idleTimer === undefined) resume()
    })
    const resize = new ResizeObserver(scene.resize)
    const lost = () => { stop(); node.classList.remove('ready'); unavailable() }
    node.addEventListener('webglcontextlost',lost)
    if (touch) window.addEventListener('scroll', scroll, { passive: true })
    else window.addEventListener('pointermove', move)
    resize.observe(node)
    observer.observe(node)
    return () => {
      stop()
      resize.disconnect()
      observer.disconnect()
      node.removeEventListener('webglcontextlost',lost)
      window.clearTimeout(idleTimer)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('pointermove', move)
      scene.dispose()
    }
  }, [paused, touch, unavailable])
  return <canvas className="crystal" ref={canvas} aria-hidden="true" />
}
