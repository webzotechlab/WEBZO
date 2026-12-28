/**
 * Water-surface ripple engine for the hero section.
 *
 *  - A small height-field wave simulation runs on the CPU (cheap: <100k cells).
 *  - A WebGL2 fragment shader draws the hero background (aurora glows + grid) and the
 *    headline/paragraph text *through* that water: everything is refracted by the wave
 *    slopes, then glints and soft shading are laid on top as light reflections.
 *  - The cursor leaves a smooth wake; raindrops fall at random positions now and then.
 *
 * While the water is calm the real DOM text is shown (crisp, selectable) and the canvas
 * only paints the background. While ripples are alive the DOM text is made transparent
 * and the same text, drawn from the DOM glyph positions, is refracted by the shader.
 * (See [data-water-*] rules in styles/index.css.)
 *
 * Returns null when it cannot run (reduced motion, no WebGL2). The caller then keeps
 * the plain CSS backdrop.
 */

// ---- Tuning -----------------------------------------------------------------------
const MAX_DPR = 2;
const MAX_PIXELS = 4.2e6; // cap on canvas pixels (keeps big/4K screens smooth)
const CELL_MIN = 4; // px per simulation cell
const MAX_GRID_W = 380;
const WAVE_SPEED = 320; // px/s ripple travel speed
const DECAY = 1.1; // amplitude e-folding rate (1/s). Higher = ripples die faster
const REFRACT = 60; // px of image shift per unit of wave slope
const NORMAL_GAIN = 4; // how strongly slopes tilt the lighting normal
const CREST_GAIN = 0.35; // crests focus light, troughs darken
const BRUSH_SIGMA = 17; // px, cursor brush softness
const BRUSH_STRENGTH = 0.2; // cursor wake strength
const DROP_SIGMA = 10; // px, raindrop size
const DROP_AMP = 1.35; // raindrop strength
const RAIN_FIRST_MS = 2200;
const RAIN_MIN_MS = 2200;
const RAIN_MAX_MS = 2200;
const ACTIVE_ON = 0.03; // wave height that switches to the refracted-text mode
const ACTIVE_OFF = 0.012;
const MAX_H = 2;
const REM = 16;
// false: text floats above the water, crisp and undistorted (ripples only move the
// background). true: the headline/paragraph are refracted by the water too.
const DISTORT_TEXT = false;

// Colors mirror the CSS tokens/gradients used by the static backdrop (styles/index.css).
const THEMES = {
  dark: {
    grid: [166 / 255, 178 / 255, 189 / 255, 0.06],
    blobs: [
      [9 / 255, 202 / 255, 219 / 255, 0.55],
      [50 / 255, 229 / 255, 242 / 255, 0.45],
      [99 / 255, 102 / 255, 241 / 255, 0.35],
    ],
    hi: [0.74, 0.98, 1.0],
    sh: [0.0, 0.03, 0.06],
    light: [0.6, 0.12], // [specular glint strength, soft light strength]
    shade: 0.22,
  },
  light: {
    grid: [17 / 255, 20 / 255, 25 / 255, 0.05],
    blobs: [
      [9 / 255, 202 / 255, 219 / 255, 0.5],
      [8 / 255, 127 / 255, 140 / 255, 0.32],
      [99 / 255, 102 / 255, 241 / 255, 0.22],
    ],
    hi: [1.0, 1.0, 1.0],
    sh: [0.03, 0.42, 0.5],
    light: [0.5, 0.25],
    shade: 0.2,
  },
};

// Aurora blobs, same geometry/motion as .hero-aurora--a/b/c in the CSS.
function blobLayout(W, H) {
  const mobile = W <= 640;
  const a = mobile
    ? { w: 30 * REM, h: 24 * REM, left: -6 * REM, top: -10 * REM }
    : { w: 52 * REM, h: 38 * REM, left: 0.05 * W, top: -10 * REM };
  const b = mobile
    ? { w: 26 * REM, h: 22 * REM, top: 0 }
    : { w: 44 * REM, h: 34 * REM, top: 0 };
  b.left = W + (mobile ? 8 : 8) * REM - b.w;
  const c = { w: 40 * REM, h: 28 * REM, left: 0.3 * W };
  c.top = H + 8 * REM - c.h;
  return [
    {
      cx: a.left + a.w / 2, cy: a.top + a.h / 2, rx: a.w / 2, ry: a.h / 2,
      from: [-4 * REM, -1 * REM, 1], to: [10 * REM, 5 * REM, 1.2], dur: 14,
    },
    {
      cx: b.left + b.w / 2, cy: b.top + b.h / 2, rx: b.w / 2, ry: b.h / 2,
      from: [2 * REM, 0, 1], to: [-10 * REM, 6 * REM, 1.15], dur: 18,
    },
    {
      cx: c.left + c.w / 2, cy: c.top + c.h / 2, rx: c.w / 2, ry: c.h / 2,
      from: [-6 * REM, 2 * REM, 1], to: [6 * REM, -4 * REM, 1.2], dur: 20, hidden: mobile,
    },
  ];
}

const VERT = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
precision highp sampler2D;

uniform vec2 uRes;        // canvas size, device px
uniform vec2 uCss;        // canvas size, css px
uniform float uDpr;
uniform float uTextOn;
uniform float uRefract;
uniform float uGain;
uniform float uCrest;
uniform sampler2D uWave;  // r: height, g: slope x, b: slope y
uniform sampler2D uText;  // premultiplied text layer
uniform vec4 uBlob[3];    // cx, cy, rx, ry (css px)
uniform vec4 uBlobCol[3]; // rgb, alpha
uniform vec4 uGrid;
uniform vec3 uHi;
uniform vec3 uSh;
uniform vec2 uLight;
uniform float uShade;

out vec4 outColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec4 over(vec4 top, vec4 bottom) { return top + bottom * (1.0 - top.a); }

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 css = px / uDpr;
  vec4 w = texture(uWave, px / uRes);
  float h = w.r;
  vec2 sl = w.gb;
  vec2 off = sl * uRefract;       // refraction shift in css px
  vec2 p = css + off;

  // technical grid, bent by the water
  vec2 gd = mod(p, 48.0);
  float gx = smoothstep(1.0, 0.4, min(abs(gd.x - 0.5), abs(gd.x - 48.5)));
  float gy = smoothstep(1.0, 0.4, min(abs(gd.y - 0.5), abs(gd.y - 48.5)));
  vec2 e = (css / uCss - vec2(0.5, 0.4)) / vec2(0.8, 0.7);
  float mask = 1.0 - smoothstep(0.25, 0.8, length(e));
  float ga = uGrid.a * max(gx, gy) * mask;
  vec4 col = vec4(uGrid.rgb * ga, ga);

  // aurora glows, crests focus the light
  float focus = 1.0 + h * uCrest;
  for (int i = 0; i < 3; i++) {
    vec2 d = (p - uBlob[i].xy) / uBlob[i].zw;
    float a = clamp(uBlobCol[i].a * clamp(1.0 - length(d), 0.0, 1.0) * focus, 0.0, 1.0);
    col = over(vec4(uBlobCol[i].rgb * a, a), col);
  }

  // soft fade into the next section (same as .hero-backdrop__fade)
  col *= clamp((uCss.y - css.y) / 112.0, 0.0, 1.0);

  // headline / paragraph seen through the water, with a hint of dispersion
  vec2 toff = off * uDpr;
  vec4 tr = texture(uText, (px + toff * 1.07) / uRes);
  vec4 tg = texture(uText, (px + toff) / uRes);
  vec4 tb = texture(uText, (px + toff * 0.93) / uRes);
  vec4 t = vec4(tr.r, tg.g, tb.b, (tr.a + tg.a + tb.a) / 3.0) * uTextOn;
  col = over(t, col);

  // light reflections on the surface
  vec3 n = normalize(vec3(-sl * uGain, 1.0));
  vec3 L = normalize(vec3(-0.55, -0.5, 0.7));
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = max(pow(max(dot(n, H), 0.0), 60.0) - pow(H.z, 60.0), 0.0);
  float lit = dot(n, L) - L.z;
  float hi = clamp(spec * uLight.x + max(lit, 0.0) * uLight.y, 0.0, 0.85);
  float sh = clamp(max(-lit, 0.0) * uShade * 3.0, 0.0, 0.5);
  col = over(vec4(uHi * hi, hi), col);
  col = over(vec4(uSh * sh, sh), col);

  col.a += (hash(px) - 0.5) / 255.0;   // dither, avoids banding in the soft glows
  outColor = col;
}`;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (u) => u * u * (3 - 2 * u);
const lerp = (a, b, t) => a + (b - a) * t;

function compile(gl, type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh);
    gl.deleteShader(sh);
    throw new Error(log || 'shader compile failed');
  }
  return sh;
}

export function createWaterRipple({ canvas, host }) {
  if (typeof window === 'undefined' || !canvas || !host) return null;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return null;

  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
  });
  if (!gl) return null;

  // ---- GL setup -------------------------------------------------------------------
  let program;
  try {
    program = gl.createProgram();
    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program));
    }
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('[waterRipple] disabled:', err);
    if (program) gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  const U = {};
  [
    'uRes', 'uCss', 'uDpr', 'uTextOn', 'uRefract', 'uGain', 'uCrest', 'uWave', 'uText',
    'uBlob', 'uBlobCol', 'uGrid', 'uHi', 'uSh', 'uLight', 'uShade',
  ].forEach((n) => { U[n] = gl.getUniformLocation(program, n); });

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.disable(gl.DEPTH_TEST);
  gl.disable(gl.BLEND);

  const makeTex = (unit) => {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  };
  const waveTex = makeTex(0);
  const textTex = makeTex(1);
  gl.uniform1i(U.uWave, 0);
  gl.uniform1i(U.uText, 1);
  gl.uniform1f(U.uRefract, REFRACT);
  gl.uniform1f(U.uGain, NORMAL_GAIN);
  gl.uniform1f(U.uCrest, CREST_GAIN);

  // text layer (2D canvas -> texture)
  const textCanvas = document.createElement('canvas');
  const tctx = textCanvas.getContext('2d');

  // ---- State ----------------------------------------------------------------------
  let W = 0;
  let H = 0;
  let dpr = 1;
  let cell = CELL_MIN;
  let gw = 0;
  let gh = 0;
  let cur;
  let prev;
  let edge;
  let waveData;
  let stepHz = 90;
  let decay = 0.98;
  let acc = 0;
  let maxAbs = 0;
  let active = false;
  let calmSince = 0;
  let textDirty = true;
  let visible = true;
  let destroyed = false;
  let raf = 0;
  let lastNow = 0;
  let lastDraw = 0;
  let nextDrop = 0;
  let theme = THEMES.dark;
  let blobs = [];
  let hasDrawn = false;
  const t0 = performance.now();

  const readTheme = () => {
    theme = document.documentElement.dataset.theme === 'light' ? THEMES.light : THEMES.dark;
    gl.uniform4f(U.uGrid, ...theme.grid);
    gl.uniform3f(U.uHi, ...theme.hi);
    gl.uniform3f(U.uSh, ...theme.sh);
    gl.uniform2f(U.uLight, ...theme.light);
    gl.uniform1f(U.uShade, theme.shade);
    textDirty = true;
  };

  // ---- Wave simulation --------------------------------------------------------------
  const allocSim = () => {
    cell = Math.max(CELL_MIN, W / MAX_GRID_W);
    gw = Math.max(8, Math.round(W / cell));
    gh = Math.max(8, Math.round(H / cell));
    cur = new Float32Array(gw * gh);
    prev = new Float32Array(gw * gh);
    waveData = new Float32Array(gw * gh * 4);
    // Absorbing rim so ripples fade out at the edges instead of bouncing back.
    edge = new Float32Array(gw * gh);
    const ramp = 14;
    for (let y = 0; y < gh; y += 1) {
      for (let x = 0; x < gw; x += 1) {
        const d = Math.min(x, y, gw - 1 - x, gh - 1 - y);
        edge[y * gw + x] = d >= ramp ? 1 : 0.9 + 0.1 * smooth(d / ramp);
      }
    }
    // c = 0.7071 cells/step for this scheme
    stepHz = WAVE_SPEED / (0.7071 * cell);
    decay = Math.exp(-DECAY / stepHz);
    acc = 0;
    maxAbs = 0;
    active = false;
    calmSince = 0;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, waveTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, gw, gh, 0, gl.RGBA, gl.FLOAT, waveData);
    setActive(false);
  };

  const stepSim = () => {
    let m = 0;
    for (let y = 1; y < gh - 1; y += 1) {
      let i = y * gw + 1;
      for (let x = 1; x < gw - 1; x += 1, i += 1) {
        const n = ((cur[i - 1] + cur[i + 1] + cur[i - gw] + cur[i + gw]) * 0.5 - prev[i])
          * decay * edge[i];
        prev[i] = n;
        const a = n < 0 ? -n : n;
        if (a > m) m = a;
      }
    }
    const tmp = cur;
    cur = prev;
    prev = tmp;
    maxAbs = m;
  };

  const stamp = (xCss, yCss, sigmaPx, amp) => {
    const sx = xCss / cell;
    const sy = yCss / cell;
    const s = sigmaPx / cell;
    const r = Math.ceil(s * 3);
    const x0 = Math.max(1, Math.floor(sx - r));
    const x1 = Math.min(gw - 2, Math.ceil(sx + r));
    const y0 = Math.max(1, Math.floor(sy - r));
    const y1 = Math.min(gh - 2, Math.ceil(sy + r));
    const k = 1 / (2 * s * s);
    for (let y = y0; y <= y1; y += 1) {
      for (let x = x0; x <= x1; x += 1) {
        const dx = x - sx;
        const dy = y - sy;
        const i = y * gw + x;
        cur[i] = clamp(cur[i] + amp * Math.exp(-(dx * dx + dy * dy) * k), -MAX_H, MAX_H);
      }
    }
    maxAbs = Math.max(maxAbs, Math.abs(amp));
  };

  const fillWaveData = () => {
    for (let y = 0; y < gh; y += 1) {
      const ym = (y > 0 ? y - 1 : y) * gw;
      const yp = (y < gh - 1 ? y + 1 : y) * gw;
      const row = y * gw;
      for (let x = 0; x < gw; x += 1) {
        const xm = x > 0 ? x - 1 : x;
        const xp = x < gw - 1 ? x + 1 : x;
        const o = (row + x) * 4;
        waveData[o] = cur[row + x];
        waveData[o + 1] = (cur[row + xp] - cur[row + xm]) * 0.5;
        waveData[o + 2] = (cur[yp + x] - cur[ym + x]) * 0.5;
        waveData[o + 3] = 1;
      }
    }
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, waveTex);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gw, gh, gl.RGBA, gl.FLOAT, waveData);
  };

  // ---- Text layer (drawn from the DOM glyph positions) ------------------------------
  const parseColors = (str) => (str.match(/rgba?\([^)]+\)/g) || []);
  const buildText = () => {
    textDirty = false;
    if (!DISTORT_TEXT) return;
    // While active the DOM text is made transparent by CSS. Read colors with that switched
    // off (synchronously, so nothing is painted in between), then switch it back on.
    const wasActive = host.hasAttribute('data-water-active');
    if (wasActive) host.removeAttribute('data-water-active');
    const hr = host.getBoundingClientRect();
    tctx.setTransform(1, 0, 0, 1, 0, 0);
    tctx.clearRect(0, 0, textCanvas.width, textCanvas.height);
    tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    tctx.textBaseline = 'alphabetic';
    tctx.textAlign = 'left';

    const range = document.createRange();
    const styles = new Map();
    const styleFor = (el) => {
      let s = styles.get(el);
      if (s) return s;
      const cs = getComputedStyle(el);
      const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      tctx.font = font;
      const m = tctx.measureText('Hg');
      const ascent = m.fontBoundingBoxAscent ?? m.actualBoundingBoxAscent ?? parseFloat(cs.fontSize) * 0.8;
      let fill = cs.color;
      const transparent = /rgba\([^)]*,\s*0\)$/.test(cs.color) || cs.color === 'transparent';
      if (transparent && cs.backgroundImage.includes('gradient')) {
        const cols = parseColors(cs.backgroundImage);
        const br = el.getBoundingClientRect();
        const bx = br.left - hr.left;
        const by = br.top - hr.top;
        const L = (br.width + br.height) * 0.7071; // 135deg css gradient length
        const cx = bx + br.width / 2;
        const cy = by + br.height / 2;
        const g = tctx.createLinearGradient(
          cx - 0.3536 * L, cy - 0.3536 * L, cx + 0.3536 * L, cy + 0.3536 * L,
        );
        g.addColorStop(0, cols[0] || '#09cadb');
        g.addColorStop(1, cols[1] || cols[0] || '#32e5f2');
        fill = g;
      } else if (transparent) {
        fill = 'rgba(0,0,0,0)';
      }
      s = { font, ascent, fill };
      styles.set(el, s);
      return s;
    };

    host.querySelectorAll('[data-water-text]').forEach((root) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode();
      while (node) {
        const parent = node.parentElement;
        if (parent && !parent.closest('.sr-only')) {
          const s = styleFor(parent);
          tctx.font = s.font;
          tctx.fillStyle = s.fill;
          const str = node.nodeValue;
          for (let i = 0; i < str.length; i += 1) {
            const ch = str[i];
            if (ch.trim()) {
              range.setStart(node, i);
              range.setEnd(node, i + 1);
              const r = range.getClientRects()[0];
              if (r && r.width > 0) {
                tctx.fillText(ch, r.left - hr.left, r.top - hr.top + s.ascent);
              }
            }
          }
        }
        node = walker.nextNode();
      }
    });
    if (wasActive) host.setAttribute('data-water-active', '');

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, textTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textCanvas);
  };

  // ---- Active (refracted text) mode -------------------------------------------------
  function setActive(on) {
    active = on;
    if (!DISTORT_TEXT) {
      gl.uniform1f(U.uTextOn, 0);
      return;
    }
    if (on) {
      host.setAttribute('data-water-active', '');
    } else {
      host.removeAttribute('data-water-active');
    }
    gl.uniform1f(U.uTextOn, on ? 1 : 0);
  }

  // ---- Sizing -----------------------------------------------------------------------
  const resize = () => {
    const r = host.getBoundingClientRect();
    const w = Math.round(r.width);
    const h = Math.round(r.height);
    if (w < 2 || h < 2) return;
    if (Math.abs(w - W) < 2 && Math.abs(h - H) < 2) return;
    W = w;
    H = h;
    dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    if (W * H * dpr * dpr > MAX_PIXELS) dpr = Math.sqrt(MAX_PIXELS / (W * H));
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    textCanvas.width = canvas.width;
    textCanvas.height = canvas.height;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(U.uRes, canvas.width, canvas.height);
    gl.uniform2f(U.uCss, W, H);
    gl.uniform1f(U.uDpr, canvas.width / W);
    dpr = canvas.width / W;
    blobs = blobLayout(W, H);
    allocSim();
    textDirty = true;
  };

  // ---- Input ------------------------------------------------------------------------
  let lastPt = null;
  const onPointerMove = (e) => {
    if (!W) return;
    const r = host.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const now = e.timeStamp;
    if (lastPt && now - lastPt.t < 100) {
      const dx = x - lastPt.x;
      const dy = y - lastPt.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.5) {
        const speed = dist / Math.max(now - lastPt.t, 4); // px/ms
        const strength = clamp(speed / 1.6, 0.05, 1);
        const n = Math.max(1, Math.ceil(dist / (cell * 1.5)));
        const amp = -BRUSH_STRENGTH * strength * Math.min(1, dist / 18) * (1.6 / Math.max(1, n * 0.45));
        for (let k = 1; k <= n; k += 1) {
          stamp(lastPt.x + (dx * k) / n, lastPt.y + (dy * k) / n, BRUSH_SIGMA, amp);
        }
      }
    }
    lastPt = { x, y, t: now };
  };
  const onPointerLeave = () => { lastPt = null; };
  const onPointerDown = (e) => {
    if (!W) return;
    const r = host.getBoundingClientRect();
    stamp(e.clientX - r.left, e.clientY - r.top, DROP_SIGMA * 1.2, -DROP_AMP * 0.7);
  };

  const rain = () => {
    // occasionally a second drop lands at the same time for a livelier surface
    rain1();
  };
  const rain1 = () => {
    stamp(
      W * (0.06 + Math.random() * 0.88),
      H * (0.08 + Math.random() * 0.74),
      DROP_SIGMA * (0.85 + Math.random() * 0.4),
      -DROP_AMP * (0.7 + Math.random() * 0.4),
    );
  };

  // ---- Frame loop -------------------------------------------------------------------
  const draw = (now) => {
    const t = (now - t0) / 1000;
    const bArr = new Float32Array(12);
    const cArr = new Float32Array(12);
    for (let i = 0; i < 3; i += 1) {
      const b = blobs[i];
      const p = (t / b.dur) % 2;
      const e = smooth(p < 1 ? p : 2 - p);
      const s = lerp(b.from[2], b.to[2], e);
      bArr[i * 4] = b.cx + lerp(b.from[0], b.to[0], e);
      bArr[i * 4 + 1] = b.cy + lerp(b.from[1], b.to[1], e);
      bArr[i * 4 + 2] = b.rx * s;
      bArr[i * 4 + 3] = b.ry * s;
      const c = theme.blobs[i];
      cArr[i * 4] = c[0];
      cArr[i * 4 + 1] = c[1];
      cArr[i * 4 + 2] = c[2];
      cArr[i * 4 + 3] = b.hidden ? 0 : c[3];
    }
    gl.uniform4fv(U.uBlob, bArr);
    gl.uniform4fv(U.uBlobCol, cArr);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    if (!hasDrawn) {
      hasDrawn = true;
      host.setAttribute('data-water-on', '');
    }
  };

  const frame = (now) => {
    if (destroyed) return;
    raf = requestAnimationFrame(frame);
    if (!W) return; // not laid out yet
    // calm water only needs a gentle 30fps drift of the glows
    if (!active && now - lastDraw < 30) return;
    lastDraw = now;
    const dt = Math.min(now - (lastNow || now), 50);
    lastNow = now;

    if (now >= nextDrop) {
      rain();
      nextDrop = now + RAIN_MIN_MS + Math.random() * (RAIN_MAX_MS - RAIN_MIN_MS);
    }

    // fixed-step physics (independent of frame rate)
    if (maxAbs > 1e-4 || active) {
      acc += (dt / 1000) * stepHz;
      let steps = Math.floor(acc);
      acc -= steps;
      if (steps > 6) steps = 6;
      for (let s = 0; s < steps; s += 1) stepSim();
    }

    if (!active && maxAbs > ACTIVE_ON) {
      if (textDirty) buildText();
      setActive(true);
      calmSince = 0;
    } else if (active) {
      if (maxAbs < ACTIVE_OFF) {
        if (!calmSince) calmSince = now;
        if (now - calmSince > 200) {
          cur.fill(0);
          prev.fill(0);
          maxAbs = 0;
          fillWaveData();
          setActive(false);
        }
      } else {
        calmSince = 0;
      }
    }

    if (active) {
      if (textDirty) buildText();
      fillWaveData();
    }
    draw(now);
  };

  const start = () => {
    if (raf || destroyed || !visible || document.hidden) return;
    lastNow = 0;
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  // ---- Observers --------------------------------------------------------------------
  const ro = new ResizeObserver(() => { resize(); });
  ro.observe(host);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start(); else stop();
  });
  io.observe(host);

  const mo = new MutationObserver(() => { textDirty = true; });
  host.querySelectorAll('[data-water-text]').forEach((el) => {
    mo.observe(el, { childList: true, characterData: true, subtree: true });
  });

  const themeObs = new MutationObserver(readTheme);
  themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  const markDirty = () => { textDirty = true; };
  document.fonts?.ready?.then(markDirty);
  document.fonts?.addEventListener?.('loadingdone', markDirty);
  const onVisibility = () => { if (document.hidden) stop(); else start(); };
  document.addEventListener('visibilitychange', onVisibility);

  const onContextLost = (e) => {
    e.preventDefault();
    destroy(); // eslint-disable-line no-use-before-define
  };
  canvas.addEventListener('webglcontextlost', onContextLost);

  host.addEventListener('pointermove', onPointerMove, { passive: true });
  host.addEventListener('pointerleave', onPointerLeave, { passive: true });
  host.addEventListener('pointerdown', onPointerDown, { passive: true });

  // ---- Go ---------------------------------------------------------------------------
  readTheme();
  resize();
  if (!W) {
    // host not laid out yet; the ResizeObserver will finish setup
    blobs = blobLayout(1280, 800);
  }
  nextDrop = performance.now() + RAIN_FIRST_MS;
  start();

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    stop();
    ro.disconnect();
    io.disconnect();
    mo.disconnect();
    themeObs.disconnect();
    document.fonts?.removeEventListener?.('loadingdone', markDirty);
    document.removeEventListener('visibilitychange', onVisibility);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    host.removeEventListener('pointermove', onPointerMove);
    host.removeEventListener('pointerleave', onPointerLeave);
    host.removeEventListener('pointerdown', onPointerDown);
    host.removeAttribute('data-water-active');
    host.removeAttribute('data-water-on');
    gl.deleteTexture(waveTex);
    gl.deleteTexture(textTex);
    gl.deleteVertexArray(vao);
    gl.deleteProgram(program);
  }

  return { destroy };
}
