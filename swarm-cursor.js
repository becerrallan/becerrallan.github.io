/* ==========================================================================
   SWARM CURSOR — MÓDULO DE PARTÍCULAS 3D EN WEBGL2
   - En espacio libre: fluido euleriano con partículas 3D siguiendo al cursor.
   - Sobre botones y tarjetas acotadas: rodea el perímetro externo y enmascara
     el interior en el fragment shader (SDF) para preservar la legibilidad del texto.
   ========================================================================== */

(() => {
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isTouch || prefersReduced) return;

  function hexToRgb01(hex) {
    const clean = hex.replace('#', '');
    const n = parseInt(clean, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  // Solo elementos acotados visibles para evitar recortes rectangulares sobre contenedores sin borde
  const TARGET_SELECTOR = [
    'a.btn',
    'button.btn',
    '.act-btn',
    '.nav-pill',
    '.icon-btn',
    '.theme-toggle',
    '.filter-pill',
    '.cert-card',
    '.bento-card',
    '.course-index-card',
    '.ssh-card',
    '.depth-dock',
    '.z-card.is-focal'
  ].join(', ');

  /**
   * Motor de partículas 3D sobre WebGL2 acoplado a una rejilla de fluido euleriano 2D.
   */
  class SwarmCursorEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.active = false;
      this.rafId = null;
      this.theme = 'dark';
      this.count = 440;
      this.spread = 76;
      this.size = 2.05;
      this.swirl = 0.62;
      this.tail = 0.5;
      this.trail = 0.62;
      this.depth = 0.65;
      this.spinSign = 1;
      this.flashAge = 99;
      this.pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5, seen: false };
      this.prevPointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
      this.targetRect = null;
      this.maskStrength = 0;
      this.lastBox = { cx: 0, cy: 0, hw: 1, hh: 1, r: 0 };
      this.initSim();
      this.initGL();
    }

    initSim() {
      this.cell = 18;
      this.resizeGrid();
      const N = this.count;
      this.px = new Float32Array(N);
      this.py = new Float32Array(N);
      this.pz = new Float32Array(N);
      this.vx = new Float32Array(N);
      this.vy = new Float32Array(N);
      this.vz = new Float32Array(N);
      this.heft = new Float32Array(N);
      this.home = new Float32Array(N);
      this.bob = new Float32Array(N);
      this.bobRate = new Float32Array(N);
      this.grain = new Float32Array(N);
      this.order = new Int32Array(N);
      this.instanceData = new Float32Array(N * 6);

      const cx = window.innerWidth * 0.5;
      const cy = window.innerHeight * 0.5;
      for (let i = 0; i < N; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random()) * this.spread * 1.4;
        this.px[i] = cx + Math.cos(a) * r;
        this.py[i] = cy + Math.sin(a) * r;
        this.pz[i] = (Math.random() - 0.5) * this.spread;
        const h = Math.random();
        this.heft[i] = h * h;
        this.home[i] = Math.random();
        this.bob[i] = Math.random() * Math.PI * 2;
        this.bobRate[i] = 0.9 + Math.random() * 1.2;
        this.grain[i] = Math.random();
        this.order[i] = i;
      }
    }

    resizeGrid() {
      this.gw = Math.min(72, Math.max(16, Math.ceil(window.innerWidth / this.cell)));
      this.gh = Math.min(48, Math.max(12, Math.ceil(window.innerHeight / this.cell)));
      this.cw = window.innerWidth / this.gw;
      this.ch = window.innerHeight / this.gh;
      const len = this.gw * this.gh;
      this.fu = new Float32Array(len);
      this.fv = new Float32Array(len);
      this.fu2 = new Float32Array(len);
      this.fv2 = new Float32Array(len);
      this.curl = new Float32Array(len);
      this.div = new Float32Array(len);
      this.pres = new Float32Array(len);
      this.pres2 = new Float32Array(len);
    }

    initGL() {
      const gl = this.canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
      if (!gl) return;
      this.gl = gl;

      const vs = `#version 300 es
        precision highp float;
        layout(location = 0) in vec2 aQuad;
        layout(location = 1) in vec4 aPosVel;
        layout(location = 2) in vec2 aDepthGrain;

        uniform vec2 uRes;
        uniform float uSize;
        uniform float uTrail;
        uniform float uDepth;
        uniform float uDpr;
        uniform float uLight;

        out vec2 vLocal;
        out vec2 vHalf;
        out vec2 vWorld;
        out float vSoft;
        out float vAlpha;
        out float vGrain;

        void main() {
          vec2 pos = aPosVel.xy;
          vec2 vel = aPosVel.zw;
          float z = aDepthGrain.x;
          float near = clamp(z / 75.0, -1.0, 1.0);
          float scale = 1.0 + near * 0.36 * uDepth;
          float speed = length(vel);
          vec2 dir = speed > 1.0 ? vel / speed : vec2(1.0, 0.0);
          vec2 perp = vec2(-dir.y, dir.x);

          float body = uSize * scale;
          float soft = uDepth * uSize * (uLight > 0.5 ? 0.3 : 1.0) * pow(abs(near), 1.55);
          float halfW = body * 0.5;
          float halfL = halfW + min(speed * uTrail * 0.015, body * 5.2);
          float pad = 1.2 / uDpr + soft + 1.0;

          vec2 local = vec2(aQuad.x * (halfL + pad), aQuad.y * (halfW + pad));
          vec2 world = pos + dir * local.x + perp * local.y;
          vec2 clip = (world / uRes) * 2.0 - 1.0;
          clip.y = -clip.y;
          gl_Position = vec4(clip, 0.0, 1.0);

          vLocal = local;
          vHalf = vec2(halfL, halfW);
          vWorld = world;
          vSoft = soft;
          vAlpha = clamp(0.2 + (near + 1.0) * 0.19, 0.14, 0.56);
          vGrain = aDepthGrain.y;
        }`;

      const fs = `#version 300 es
        precision highp float;
        in vec2 vLocal;
        in vec2 vHalf;
        in vec2 vWorld;
        in float vSoft;
        in float vAlpha;
        in float vGrain;
        out vec4 outColor;

        uniform vec3 uColor;
        uniform vec3 uAccent;
        uniform float uFlash;
        uniform float uDpr;
        uniform vec4 uBox;
        uniform float uBoxR;
        uniform float uBoxMask;

        float sdRoundBox(vec2 p, vec2 b, float r) {
          vec2 q = abs(p) - (b - vec2(r));
          return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
        }

        void main() {
          float seg = max(0.0, vHalf.x - vHalf.y);
          vec2 p = vLocal;
          p.x -= clamp(p.x, -seg, seg);
          float d = length(p) - vHalf.y;

          float edge = 0.7 / uDpr + vSoft;
          float mask = 1.0 - smoothstep(-edge, edge, d);
          if (mask < 0.005) discard;

          // Atenuación orgánica junto al perímetro del contenedor para evitar bordes abruptos
          if (uBoxMask > 0.01) {
            float bd = sdRoundBox(vWorld - uBox.xy, uBox.zw, uBoxR);
            float outside = smoothstep(-6.0, 10.0, bd);
            mask *= mix(1.0, outside, uBoxMask);
            if (mask < 0.005) discard;
          }

          float head = clamp((vLocal.x + vHalf.x) / max(2.0 * vHalf.x, 1.0), 0.0, 1.0);
          float ramp = 0.22 + 0.78 * head * head;
          float mixAmt = clamp(uFlash + vGrain * 0.28, 0.0, 1.0);
          vec3 col = mix(uColor, uAccent, mixAmt);
          float a = mask * vAlpha * ramp;
          outColor = vec4(col * a, a);
        }`;

      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };

      const p = gl.createProgram();
      gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
      gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p);
      this.prog = p;
      this.u = {
        uRes: gl.getUniformLocation(p, 'uRes'),
        uSize: gl.getUniformLocation(p, 'uSize'),
        uTrail: gl.getUniformLocation(p, 'uTrail'),
        uDepth: gl.getUniformLocation(p, 'uDepth'),
        uDpr: gl.getUniformLocation(p, 'uDpr'),
        uLight: gl.getUniformLocation(p, 'uLight'),
        uColor: gl.getUniformLocation(p, 'uColor'),
        uAccent: gl.getUniformLocation(p, 'uAccent'),
        uFlash: gl.getUniformLocation(p, 'uFlash'),
        uBox: gl.getUniformLocation(p, 'uBox'),
        uBoxR: gl.getUniformLocation(p, 'uBoxR'),
        uBoxMask: gl.getUniformLocation(p, 'uBoxMask')
      };

      this.vao = gl.createVertexArray();
      gl.bindVertexArray(this.vao);

      const quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
      const qBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, qBuf);
      gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

      this.instBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.instBuf);
      gl.bufferData(gl.ARRAY_BUFFER, this.instanceData.byteLength, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 24, 0);
      gl.vertexAttribDivisor(1, 1);
      gl.enableVertexAttribArray(2);
      gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 24, 16);
      gl.vertexAttribDivisor(2, 1);

      this.resizeCanvas();
    }

    resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.dpr = dpr;
      this.canvas.width = Math.max(2, Math.floor(window.innerWidth * dpr));
      this.canvas.height = Math.max(2, Math.floor(window.innerHeight * dpr));
      this.resizeGrid();
    }

    updateTargetFromPoint(x, y) {
      const el = document.elementFromPoint(x, y);
      if (!el || el.closest('.modal-backdrop:not([hidden])')) {
        this.targetRect = null;
        return;
      }
      const hit = el.closest(TARGET_SELECTOR);
      if (hit) {
        const r = hit.getBoundingClientRect();
        if (r.width > 16 && r.height > 16) {
          const br = parseFloat(getComputedStyle(hit).borderRadius) || 4;
          this.targetRect = {
            cx: r.left + r.width * 0.5,
            cy: r.top + r.height * 0.5,
            hw: r.width * 0.5,
            hh: r.height * 0.5,
            r: Math.min(br, r.width * 0.48, r.height * 0.48)
          };
          return;
        }
      }
      this.targetRect = null;
    }

    refreshTargetRect() {
      if (!this.pointer.seen) return;
      this.updateTargetFromPoint(this.pointer.x, this.pointer.y);
    }

    onMove(x, y) {
      if (!this.pointer.seen) {
        this.prevPointer.x = x;
        this.prevPointer.y = y;
        this.pointer.seen = true;
      }
      this.pointer.x = x;
      this.pointer.y = y;
      this.updateTargetFromPoint(x, y);
    }

    onClick(x, y) {
      this.spinSign *= -1;
      this.flashAge = 0;
      const maxR = this.spread * 2.2;
      for (let j = 0; j < this.gh; j++) {
        for (let i = 0; i < this.gw; i++) {
          const gx = (i + 0.5) * this.cw;
          const gy = (j + 0.5) * this.ch;
          const dx = gx - x;
          const dy = gy - y;
          const d = Math.hypot(dx, dy);
          if (d < maxR && d > 1) {
            const idx = j * this.gw + i;
            const nx = dx / d;
            const ny = dy / d;
            const kick = 740 * (1 - d / maxR);
            const twist = this.spinSign * 460 * (d / this.spread) * Math.exp(-(d * d) / (this.spread * this.spread));
            this.fu[idx] += nx * kick - ny * twist;
            this.fv[idx] += ny * kick + nx * twist;
          }
        }
      }
    }

    setTheme(theme) {
      this.theme = theme === 'vague-light' ? 'light' : 'dark';
    }

    /**
     * Calcula la distancia firmada (SDF) y el vector normal unitario respecto a un rectángulo
     * redondeado para guiar el contorno de partículas sin invadir el texto interior.
     * @param {number} x - Coordenada horizontal del punto en píxeles.
     * @param {number} y - Coordenada vertical del punto en píxeles.
     * @param {{cx: number, cy: number, hw: number, hh: number, r: number}} tr - Caja objetivo.
     * @returns {{d: number, nx: number, ny: number}} Distancia firmada y normal exterior.
     */
    rectSDF(x, y, tr) {
      const qx = Math.abs(x - tr.cx) - (tr.hw - tr.r);
      const qy = Math.abs(y - tr.cy) - (tr.hh - tr.r);
      const ax = Math.max(qx, 0);
      const ay = Math.max(qy, 0);
      const outD = Math.hypot(ax, ay);
      const inD = Math.min(Math.max(qx, qy), 0);
      const d = outD + inD - tr.r;
      const sx = x >= tr.cx ? 1 : -1;
      const sy = y >= tr.cy ? 1 : -1;
      let nx = 0, ny = 0;
      if (outD > 1e-4) {
        nx = (ax / outD) * sx;
        ny = (ay / outD) * sy;
      } else if (qx > qy) {
        nx = sx;
      } else {
        ny = sy;
      }
      return { d, nx, ny };
    }

    sampleFlow(x, y) {
      const fx = Math.max(0.5, Math.min(this.gw - 1.5, x / this.cw - 0.5));
      const fy = Math.max(0.5, Math.min(this.gh - 1.5, y / this.ch - 0.5));
      const i0 = Math.floor(fx), j0 = Math.floor(fy);
      const tx = fx - i0, ty = fy - j0;
      const w = this.gw;
      const a = j0 * w + i0, b = a + 1, c = a + w, d = c + 1;
      const u = (this.fu[a] * (1 - tx) + this.fu[b] * tx) * (1 - ty) + (this.fu[c] * (1 - tx) + this.fu[d] * tx) * ty;
      const v = (this.fv[a] * (1 - tx) + this.fv[b] * tx) * (1 - ty) + (this.fv[c] * (1 - tx) + this.fv[d] * tx) * ty;
      return [u, v];
    }

    /**
     * Avanza un paso del campo de velocidad 2D: inyección de fuerzas (cursor o borde SDF),
     * confinamiento de vorticidad, advección semi-lagrangiana y proyección de presión (Jacobi).
     * @param {number} dt - Delta de tiempo en segundos (acotado para estabilidad numérica).
     * @param {number} timeSec - Tiempo transcurrido en segundos.
     */
    stepFluid(dt, timeSec) {
      const gw = this.gw, gh = this.gh;
      const px = this.pointer.x, py = this.pointer.y;
      const pvx = (px - this.prevPointer.x) / Math.max(0.008, dt);
      const pvy = (py - this.prevPointer.y) / Math.max(0.008, dt);
      this.prevPointer.x = px;
      this.prevPointer.y = py;

      const spread = this.spread;
      const tr = this.targetRect;
      const band = tr ? Math.min(18, Math.max(7, Math.min(tr.hw, tr.hh) * 0.22)) : 12;

      for (let j = 1; j < gh - 1; j++) {
        const gy = (j + 0.5) * this.ch;
        for (let i = 1; i < gw - 1; i++) {
          const gx = (i + 0.5) * this.cw;
          const idx = j * gw + i;
          if (tr) {
            const { d, nx, ny } = this.rectSDF(gx, gy, tr);
            const distToBand = Math.abs(d - (6 + band * 0.5));
            if (distToBand < 75) {
              const w = Math.exp(-(distToBand * distToBand) / 1400);
              this.fu[idx] += (-ny * this.spinSign) * 240 * w * dt * 6;
              this.fv[idx] += (nx * this.spinSign) * 240 * w * dt * 6;
            }
          } else {
            const dx = gx - px, dy = gy - py;
            const d2 = dx * dx + dy * dy;
            if (d2 < spread * spread * 4.5) {
              const w = Math.exp(-d2 / (spread * spread * 0.55));
              const d = Math.sqrt(d2) + 1;
              const wx = Math.sin(gy * 0.018 + timeSec * 1.4) * 52;
              const wy = Math.cos(gx * 0.018 - timeSec * 1.2) * 52;
              this.fu[idx] += (pvx * 0.42 + (-dy / d) * 95 * this.swirl + wx) * w * dt * 5;
              this.fv[idx] += (pvy * 0.42 + (dx / d) * 95 * this.swirl + wy) * w * dt * 5;
            }
          }
        }
      }

      for (let j = 1; j < gh - 1; j++) {
        for (let i = 1; i < gw - 1; i++) {
          const idx = j * gw + i;
          this.curl[idx] = (this.fv[idx + 1] - this.fv[idx - 1]) * 0.5 - (this.fu[idx + gw] - this.fu[idx - gw]) * 0.5;
        }
      }
      const vortAmp = this.swirl * 3.6;
      for (let j = 2; j < gh - 2; j++) {
        for (let i = 2; i < gw - 2; i++) {
          const idx = j * gw + i;
          const dwx = Math.abs(this.curl[idx + 1]) - Math.abs(this.curl[idx - 1]);
          const dwy = Math.abs(this.curl[idx + gw]) - Math.abs(this.curl[idx - gw]);
          const len = Math.hypot(dwx, dwy) + 1e-4;
          this.fu[idx] += (dwy / len) * this.curl[idx] * vortAmp * dt;
          this.fv[idx] -= (dwx / len) * this.curl[idx] * vortAmp * dt;
        }
      }

      const fade = Math.exp(-dt / (0.35 + 1.4 * this.swirl));
      for (let j = 1; j < gh - 1; j++) {
        for (let i = 1; i < gw - 1; i++) {
          const idx = j * gw + i;
          const bx = (i + 0.5) * this.cw - this.fu[idx] * dt;
          const by = (j + 0.5) * this.ch - this.fv[idx] * dt;
          const [su, sv] = this.sampleFlow(bx, by);
          this.fu2[idx] = su * fade;
          this.fv2[idx] = sv * fade;
        }
      }
      this.fu.set(this.fu2);
      this.fv.set(this.fv2);

      for (let j = 1; j < gh - 1; j++) {
        for (let i = 1; i < gw - 1; i++) {
          const idx = j * gw + i;
          this.div[idx] = 0.5 * (this.fu[idx + 1] - this.fu[idx - 1] + this.fv[idx + gw] - this.fv[idx - gw]);
          this.pres[idx] *= 0.75;
        }
      }
      for (let it = 0; it < 10; it++) {
        for (let j = 1; j < gh - 1; j++) {
          for (let i = 1; i < gw - 1; i++) {
            const idx = j * gw + i;
            this.pres2[idx] = 0.25 * (this.pres[idx - 1] + this.pres[idx + 1] + this.pres[idx - gw] + this.pres[idx + gw] - this.div[idx]);
          }
        }
        const tmp = this.pres; this.pres = this.pres2; this.pres2 = tmp;
      }
      for (let j = 1; j < gh - 1; j++) {
        for (let i = 1; i < gw - 1; i++) {
          const idx = j * gw + i;
          this.fu[idx] -= 0.5 * (this.pres[idx + 1] - this.pres[idx - 1]);
          this.fv[idx] -= 0.5 * (this.pres[idx + gw] - this.pres[idx - gw]);
        }
      }
    }

    /**
     * Integra posiciones y velocidades de las partículas con 2 subpasos: repulsión local vía
     * spatial hashing, atracción al cursor o perímetro SDF y ordenamiento por profundidad Z.
     * @param {number} dt - Delta de tiempo en segundos.
     * @param {number} timeSec - Tiempo transcurrido en segundos.
     */
    stepParticles(dt, timeSec) {
      const N = this.count;
      const tr = this.targetRect;
      const spread = this.spread;
      const band = tr ? Math.min(18, Math.max(7, Math.min(tr.hw, tr.hh) * 0.22)) : 12;
      const px = this.pointer.x, py = this.pointer.y;

      const gap = spread * Math.sqrt(Math.PI / N) * 1.5;
      const invGap = 1 / Math.max(8, gap);
      const buckets = new Map();
      const subDt = dt * 0.5;

      for (let sub = 0; sub < 2; sub++) {
        buckets.clear();
        for (let i = 0; i < N; i++) {
          const key = (Math.floor(this.px[i] * invGap) << 16) ^ Math.floor(this.py[i] * invGap);
          let arr = buckets.get(key);
          if (!arr) { arr = []; buckets.set(key, arr); }
          if (arr.length < 12) arr.push(i);
        }

        for (let i = 0; i < N; i++) {
          const x = this.px[i], y = this.py[i];
          const [fu, fv] = this.sampleFlow(x, y);
          const drag = 10 * (1 - 0.58 * this.tail * this.heft[i]);
          let ax = (fu - this.vx[i]) * drag;
          let ay = (fv - this.vy[i]) * drag;

          const cx = Math.floor(x * invGap);
          const cy = Math.floor(y * invGap);
          for (let ox = -1; ox <= 1; ox++) {
            for (let oy = -1; oy <= 1; oy++) {
              const list = buckets.get(((cx + ox) << 16) ^ (cy + oy));
              if (!list) continue;
              for (let m = 0; m < list.length; m++) {
                const j = list[m];
                if (j === i) continue;
                const dx = x - this.px[j];
                const dy = y - this.py[j];
                const d2 = dx * dx + dy * dy;
                if (d2 > 0.01 && d2 < gap * gap) {
                  const d = Math.sqrt(d2);
                  const rep = (1 - d / gap);
                  const force = rep * rep * 3200;
                  ax += (dx / d) * force;
                  ay += (dy / d) * force;
                }
              }
            }
          }

          if (tr) {
            const { d, nx, ny } = this.rectSDF(x, y, tr);
            const desired = 10 + band * this.home[i] * this.home[i];
            const err = d - desired;
            const hold = d < 6 ? 340 : 88;
            ax -= nx * err * hold;
            ay -= ny * err * hold;
            ax += (-ny * this.spinSign) * 145;
            ay += (nx * this.spinSign) * 145;
          } else {
            const dx = px - x;
            const dy = py - y;
            const d = Math.hypot(dx, dy) + 1e-4;
            const gather = 12 * (1 - 0.52 * this.tail);
            ax += dx * gather;
            ay += dy * gather;
            // Repulsión suave en el centro del cursor para mantener legible el texto debajo
            if (d < 18) {
              const pushOut = (1 - d / 18) * 420;
              ax -= (dx / d) * pushOut;
              ay -= (dy / d) * pushOut;
            } else if (d > spread) {
              const pull = 28 * (1 - 0.52 * this.tail);
              ax += (dx / d) * (d - spread) * pull;
              ay += (dy / d) * (d - spread) * pull;
            }
          }

          this.vx[i] += ax * subDt;
          this.vy[i] += ay * subDt;
          this.px[i] += this.vx[i] * subDt;
          this.py[i] += this.vy[i] * subDt;

          const targetZ = Math.sin(timeSec * this.bobRate[i] + this.bob[i]) * spread * (tr ? 0.14 : 0.55);
          this.vz[i] += ((targetZ - this.pz[i]) * 18 - this.vz[i] * 5.5) * subDt;
          this.pz[i] += this.vz[i] * subDt;
        }
      }

      const targetMask = tr ? 1 : 0;
      this.maskStrength += (targetMask - this.maskStrength) * 0.24;
      if (tr) {
        this.lastBox.cx = tr.cx;
        this.lastBox.cy = tr.cy;
        this.lastBox.hw = tr.hw;
        this.lastBox.hh = tr.hh;
        this.lastBox.r = tr.r;
      }

      const ord = this.order;
      for (let i = 1; i < N; i++) {
        const key = ord[i];
        const kz = this.pz[key];
        let j = i - 1;
        while (j >= 0 && this.pz[ord[j]] > kz) {
          ord[j + 1] = ord[j];
          j--;
        }
        ord[j + 1] = key;
      }

      const out = this.instanceData;
      for (let k = 0; k < N; k++) {
        const i = ord[k];
        const o = k * 6;
        out[o] = this.px[i];
        out[o + 1] = this.py[i];
        out[o + 2] = this.vx[i];
        out[o + 3] = this.vy[i];
        out[o + 4] = this.pz[i];
        out[o + 5] = this.grain[i];
      }
    }

    render() {
      const gl = this.gl;
      if (!gl) return;
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      gl.useProgram(this.prog);
      gl.bindVertexArray(this.vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.instBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.instanceData);

      const isLight = this.theme === 'light';
      const col = isLight ? hexToRgb01('#4e6f8a') : hexToRgb01('#8ba9c1');
      const acc = isLight ? hexToRgb01('#3e607a') : hexToRgb01('#a8c4d9');

      gl.uniform2f(this.u.uRes, window.innerWidth, window.innerHeight);
      gl.uniform1f(this.u.uSize, this.size);
      gl.uniform1f(this.u.uTrail, this.trail);
      gl.uniform1f(this.u.uDepth, this.depth);
      gl.uniform1f(this.u.uDpr, this.dpr);
      gl.uniform1f(this.u.uLight, isLight ? 1.0 : 0.0);
      gl.uniform3f(this.u.uColor, col[0], col[1], col[2]);
      gl.uniform3f(this.u.uAccent, acc[0], acc[1], acc[2]);
      gl.uniform1f(this.u.uFlash, Math.exp(-this.flashAge / 0.3));
      gl.uniform4f(this.u.uBox, this.lastBox.cx, this.lastBox.cy, this.lastBox.hw, this.lastBox.hh);
      gl.uniform1f(this.u.uBoxR, this.lastBox.r);
      gl.uniform1f(this.u.uBoxMask, this.maskStrength);

      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.count);
    }

    start() {
      if (!this.gl || this.active) return;
      this.active = true;
      this.canvas.style.display = 'block';
      this.setTheme(document.documentElement.getAttribute('data-theme'));
      this.lastTime = performance.now();
      const tick = (now) => {
        if (!this.active) return;
        const dt = Math.min(0.032, Math.max(0.006, (now - this.lastTime) / 1000));
        this.lastTime = now;
        this.flashAge += dt;
        this.refreshTargetRect();
        const t = now * 0.001;
        this.stepFluid(dt, t);
        this.stepParticles(dt, t);
        this.render();
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    stop() {
      this.active = false;
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.canvas.style.display = 'none';
    }

    toggle() {
      if (this.active) this.stop();
      else this.start();
    }
  }

  function initSwarmCursor() {
    const canvas = document.createElement('canvas');
    canvas.className = 'swarm-layer';
    canvas.id = 'swarm-cursor-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    const swarm = new SwarmCursorEngine(canvas);
    window.__swarmCursor = swarm;

    window.addEventListener('pointermove', (e) => swarm.onMove(e.clientX, e.clientY));
    window.addEventListener('pointerdown', (e) => swarm.onClick(e.clientX, e.clientY));
    window.addEventListener('resize', () => swarm.resizeCanvas());

    const mo = new MutationObserver(() => {
      swarm.setTheme(document.documentElement.getAttribute('data-theme'));
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    swarm.start();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSwarmCursor);
  } else {
    initSwarmCursor();
  }
})();
