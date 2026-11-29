/* =====================================================================
   WEBZO — scene.js: real-time 3D nature hero (plain WebGL, no library)
   A calm lake at morning: layered forested hills fading into mist, soft
   drifting clouds, rippling water with true reflections, and the WEBZO
   logo (orbital ring + node) floating and turning in 3D above the water.
   Everything is drawn by one fragment shader on one full-screen triangle.

   Speed rules:
   - A pre-rendered still (CSS background on .scene) is shown first, so the
     page paints instantly and the scene is never on the critical path.
   - Loaded with `defer`, started after the first frame of the page.
   - Renders below device resolution and adapts: if frames run slow the
     render scale drops; if still slow the animation stops on a still frame.
   - Pauses when the hero is off-screen or the tab is hidden.
   - Skipped entirely for prefers-reduced-motion, Save-Data, very low-memory
     devices, or when WebGL is unavailable (the still image stays).
   ===================================================================== */
(() => {
  'use strict';
  const host = document.querySelector('[data-scene]');
  if (!host) return;
  const mq = (q) => window.matchMedia(q).matches;
  const conn = navigator.connection || {};
  if (mq('(prefers-reduced-motion: reduce)') || conn.saveData || (navigator.deviceMemory && navigator.deviceMemory <= 2)) return;

  const params = new URLSearchParams(location.search);
  const posterMode = params.has('scene-t'); // used only to render the still images

  const init = () => {
  const canvas = document.createElement('canvas');
  canvas.className = 'scene__canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: false });
  if (!gl) return;
  // Software renderers (no GPU) would stutter: keep the still image instead.
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
  if (!posterMode && /swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)) return;

  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FS = `
precision mediump float;
uniform vec2 uRes; uniform float uT; uniform vec2 uLook; uniform vec3 uRing; uniform float uHor;
#define PI 3.14159265
float h1(float n){return fract(sin(n)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s;}

const vec3 SUN=vec3(.42,.10,.90);
// ---- the logo: torus ring + node sphere, turning slowly ----
mat3 rotY(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}
mat3 rotX(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
vec3 ringC(){return uRing+vec3(0.,.1*sin(uT*.6),0.);}
float logoSD(vec3 p, out float isNode){
  p-=ringC();
  p=rotX(.22)*rotY(uT*.25)*p;
  float tor=length(vec2(length(p.xy)-1.5,p.z))-.06;
  float node=length(p-vec3(-.55,.47,0.))-.34;
  isNode=step(node,tor);
  return min(tor,node);
}
// returns rgb + alpha(coverage) of the logo along a ray, with a soft cyan halo
vec4 logo(vec3 ro, vec3 rd){
  vec3 oc=ro-ringC(); float b=dot(oc,rd), c=dot(oc,oc)-2.3*2.3, h=b*b-c;
  if(h<0.) return vec4(0.);
  float t=max(-b-sqrt(h),0.), tEnd=-b+sqrt(h), md=1e3, isN=0.;
  for(int i=0;i<40;i++){
    vec3 p=ro+rd*t; float d=logoSD(p,isN); md=min(md,d);
    if(d<.004){
      // simple shading: emissive cyan with a bright rim and sun highlight
      vec2 e=vec2(.006,0.); float dn;
      vec3 n=normalize(vec3(logoSD(p+e.xyy,dn)-logoSD(p-e.xyy,dn),logoSD(p+e.yxy,dn)-logoSD(p-e.yxy,dn),logoSD(p+e.yyx,dn)-logoSD(p-e.yyx,dn)));
      float dif=clamp(dot(n,normalize(SUN)),0.,1.);
      float rim=pow(1.-clamp(dot(n,-rd),0.,1.),2.);
      vec3 base=vec3(0.,.80,.88);
      vec3 col=base*(.85+.35*dif)+vec3(.8,1.,1.)*rim*.7+pow(max(dot(reflect(rd,n),normalize(SUN)),0.),24.)*.9;
      return vec4(col,1.);
    }
    t+=d; if(t>tEnd) break;
  }
  float glow=exp(-md*5.)*.45;
  return vec4(vec3(0.,.85,.92)*glow,glow*.7);
}
// ---- sky, clouds and layered forest hills (anything above the water) ----
float hill(float a,float f,float s,float amp,float base){return base+amp*(n1(a*f+s)*.7+n1(a*f*2.3+s*1.7)*.3);}
vec3 above(vec3 rd, bool cheap){
  float e=rd.y/length(rd.xz), a=rd.x/rd.z+uT*.0;
  // sky
  vec3 col=mix(vec3(.93,.97,.98),vec3(.70,.86,.93),pow(clamp(e*1.6,0.,1.),.7));
  float sd=max(dot(normalize(rd),normalize(SUN)),0.);
  col+=vec3(1.,.95,.86)*(pow(sd,90.)*.55+pow(sd,8.)*.16);
  // clouds on a high plane
  if(rd.y>.01){
    vec2 q=rd.xz/rd.y*.55+vec2(uT*.012,0.);
    float c=cheap? n2(q*.8)*.9 : fbm(q*.8);
    float m=smoothstep(.42,.8,c)*smoothstep(.0,.12,e);
    vec3 cc=mix(vec3(.80,.89,.93),vec3(1.),smoothstep(.5,.9,c));
    col=mix(col,cc,m*.85);
  }
  // forest hills, far to near: lighter and bluer with distance (aerial perspective)
  float tree=n1(a*260.)*.5+n1(a*610.)*.5;
  float h;
  h=hill(a,1.6,3.,.065,.006);           if(e<h) col=mix(vec3(.66,.80,.86),col,.25);
  h=hill(a,2.4,11.,.055,.0)+tree*.004;   if(e<h) col=mix(vec3(.50,.69,.73),vec3(.66,.80,.86),.2);
  h=hill(a+.35,3.6,27.,.040,-.006)+tree*.007; if(e<h) col=vec3(.30,.52,.48);
  // shoreline treeline on the sides frames the lake
  float side=smoothstep(.55,1.4,abs(a-.05));
  h=side*.09+tree*.012*side-.004;       if(e<h) col=vec3(.17,.37,.35);
  // morning mist hugging the water line
  col=mix(col,vec3(.90,.95,.96),exp(-abs(e)*55.)*.55);
  return col;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;
  vec3 ro=vec3(0.,.55+uLook.y*.25,0.);
  vec3 rd=normalize(vec3(uv.x+uLook.x*.08,uv.y+uHor+uLook.y*.06,1.55));
  vec3 col;
  if(rd.y>0.){
    col=above(rd,false);
    vec4 L=logo(ro,rd); col=mix(col,L.rgb,L.a)+L.rgb*(1.-L.a)*.6;
  }else{
    float t=-ro.y/rd.y; vec3 p=ro+rd*t;
    // animated ripples, faded with distance to avoid shimmer
    float fade=exp(-t*.06);
    vec2 w=p.xz*vec2(1.,1.8);
    float dx=(n2(w*1.3+vec2(uT*.35,0.))-n2(w*1.3+vec2(uT*.35+.4,0.)))+.6*(n2(w*3.1-vec2(0.,uT*.5))-.5);
    float dz=(n2(w*1.1+vec2(0.,uT*.3))-n2(w*1.1+vec2(.37,uT*.3)))+.6*(n2(w*2.7+vec2(uT*.4,1.3))-.5);
    vec3 n=normalize(vec3(dx*.13*fade,1.,dz*.13*fade));
    vec3 r=reflect(rd,n); r.y=max(r.y,.0015);
    vec3 refl=above(r,true);
    vec4 L=logo(p,r); refl=mix(refl,L.rgb,L.a*.9)+L.rgb*(1.-L.a)*.5;
    float fr=.04+.96*pow(1.-max(dot(-rd,n),0.),5.);
    vec3 deep=vec3(.20,.44,.48);
    col=mix(deep,refl,clamp(fr*1.25,0.,1.));
    col=mix(col,vec3(.90,.95,.96),exp(-t*.03)*0.+(1.-exp(-t*.012))*.35);
  }
  // gentle vignette + grain-free tone
  col*=1.-.12*dot(uv*.7,uv*.7);
  gl_FragColor=vec4(pow(col,vec3(.98)),1.);
}`;
  // Compile without blocking the main thread where the browser supports it.
  const sh = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); return x; };
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  const prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  const par = gl.getExtension('KHR_parallel_shader_compile');
  const whenReady = (cb) => {
    if (par && !gl.getProgramParameter(prog, par.COMPLETION_STATUS_KHR)) { requestAnimationFrame(() => whenReady(cb)); return; }
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn(gl.getShaderInfoLog(fs)); return; }
    cb();
  };
  whenReady(() => {
  gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n) => gl.getUniformLocation(prog, n);
  const uRes = U('uRes'), uT = U('uT'), uLook = U('uLook'), uRing = U('uRing'), uHor = U('uHor');

  // Render scale relative to CSS pixels (never device pixels): the scene is soft by nature.
  let scale = parseFloat(params.get('scene-scale')) || (window.innerWidth < 700 ? 0.5 : 0.62);
  const fixedT = posterMode ? parseFloat(params.get('scene-t')) : null; // used to render the still images
  let w = 0, h = 0;
  const resize = () => {
    const r = host.getBoundingClientRect();
    w = Math.max(1, Math.round(r.width * scale)); h = Math.max(1, Math.round(r.height * scale));
    canvas.width = w; canvas.height = h;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uRes, w, h);
    gl.uniform1f(uHor, parseFloat(params.get('scene-horizon')) || 0.34);
    // Logo floats to the right on wide layouts, centred-high on tall (mobile) ones.
    const aspect = r.width / r.height;
    if (params.has('scene-noring')) gl.uniform3f(uRing, 0, -50, 14);
    else if (aspect > 1.15) gl.uniform3f(uRing, Math.min(7, (aspect * 0.5 - 0.33) / 1.55 * 14), 3.9, 14);
    else { // tall phone layout: push the logo further away so it sits, smaller, behind the UI cards
      const z = Math.min(40, Math.max(14, 1.5 * 1.55 / (0.165 * aspect)));
      gl.uniform3f(uRing, 0, 0.55 + 0.045 * z, z);
    }
  };

  let lookX = 0, lookY = 0, tx = 0, ty = 0;
  const fine = mq('(hover: hover) and (pointer: fine)');
  if (fine) window.addEventListener('pointermove', (e) => { tx = (e.clientX / window.innerWidth) * 2 - 1; }, { passive: true });
  window.addEventListener('scroll', () => { ty = Math.min(1, window.scrollY / Math.max(1, host.offsetHeight)); }, { passive: true });

  let degraded = false, visible = true, running = false, raf = 0, t0 = performance.now(), last = 0;
  let frames = 0, sum = 0, checkAt = 0;
  const draw = (now) => {
    raf = 0;
    if (!visible || document.hidden) { running = false; return; }
    lookX += (tx - lookX) * 0.05; lookY += (ty - lookY) * 0.08;
    gl.uniform1f(uT, fixedT !== null ? fixedT : (now - t0) / 1000);
    gl.uniform2f(uLook, lookX, lookY);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // Adaptive quality: average frame time over short windows during the first frames.
    // Too slow -> lower the render scale; still too slow (or very slow) -> stop and hand
    // back to the full-quality still image. The canvas only fades in once it keeps up.
    if (last && frames < 300) {
      frames++; sum += now - last;
      if (frames - checkAt >= 20) {
        const avg = sum / (frames - checkAt);
        if (avg > 45 || (avg > 22 && scale <= 0.36)) { running = false; degraded = true; host.classList.remove('is-live'); return; }
        if (avg > 22) resize(scale = Math.max(0.34, scale * 0.72));
        else if (!host.classList.contains('is-live')) host.classList.add('is-live');
        sum = 0; checkAt = frames;
      }
    }
    last = now;
    if (fixedT !== null) { host.classList.add('is-live'); running = false; return; }
    raf = requestAnimationFrame(draw);
  };
  const start = () => { if (!degraded && !running && visible && !document.hidden) { running = true; last = 0; raf = requestAnimationFrame(draw); } };

  host.prepend(canvas);
  resize();
  let rt = 0;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { resize(); start(); }, 150); });
  new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) start(); }).observe(host);
  document.addEventListener('visibilitychange', start);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); cancelAnimationFrame(raf); host.classList.remove('is-live'); });
  // Start after the page has painted so the scene never delays first render.
  requestAnimationFrame(() => setTimeout(start, 60));
  });
  };
  // Start only once the page has loaded and the browser is idle, so the scene never
  // competes with first paint or input.
  const later = () => (window.requestIdleCallback ? requestIdleCallback(init, { timeout: 2500 }) : setTimeout(init, 300));
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later, { once: true });
})();
