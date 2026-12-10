/* A slow, grainy, painted background for the frames behind screens.
   Domain-warped noise in three soft colours, plus film grain. */
const FRAG = `
precision mediump float;
uniform vec2 r; uniform float t; uniform vec3 a; uniform vec3 b; uniform vec3 c;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,s=.5;for(int i=0;i<5;i++){v+=s*n(p);p*=2.02;s*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/r; vec2 p=uv*vec2(r.x/r.y,1.)*1.6;
  vec2 q=vec2(fbm(p+t*.04),fbm(p+vec2(5.2,1.3)-t*.03));
  float f=fbm(p+2.4*q+t*.02);
  vec3 col=mix(a,b,smoothstep(.25,.75,f));
  col=mix(col,c,smoothstep(.45,.95,q.y));
  col+= (h(gl_FragCoord.xy+fract(t)*91.)-.5)*.09;
  gl_FragColor=vec4(col,1.);
}`;
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16) / 255);
const PALETTES = {
  light: ['#D6C6F6', '#F5D3BF', '#C3D8F5'],
  dark: ['#231B38', '#2B2026', '#1A2433'],
  vivid: ['#2F63E0', '#E8336D', '#5CC9C0'],
};
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function mountShaders(selector = '.frame') {
  document.querySelectorAll(selector).forEach((el) => {
    const cv = document.createElement('canvas');
    cv.className = 'shader';
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:0;border-radius:inherit;pointer-events:none';
    el.style.position = 'relative'; el.style.background = 'transparent';
    el.prepend(cv);
    [...el.children].forEach((c) => { if (c !== cv) { c.style.position ||= 'relative'; c.style.zIndex = 1; } });
    const gl = cv.getContext('webgl', { antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (k) => gl.getUniformLocation(pr, k);
    const seed = Math.random() * 100;
    let raf = 0, visible = false;
    const size = () => { const s = 0.5; cv.width = Math.max(2, el.clientWidth * s); cv.height = Math.max(2, el.clientHeight * s); gl.viewport(0, 0, cv.width, cv.height); };
    const draw = (now) => {
      const pal = PALETTES[el.dataset.palette || (document.documentElement.classList.contains('dark') ? 'dark' : 'light')].map(hex);
      gl.uniform2f(U('r'), cv.width, cv.height); gl.uniform1f(U('t'), seed + now / 1000);
      gl.uniform3fv(U('a'), pal[0]); gl.uniform3fv(U('b'), pal[1]); gl.uniform3fv(U('c'), pal[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    };
    size(); new ResizeObserver(() => { size(); draw(performance.now()); }).observe(el);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(draw); }).observe(el);
    draw(0);
  });
}
