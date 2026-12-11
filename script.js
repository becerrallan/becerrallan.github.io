/* ==========================================================================
   PORTFOLIO DATA & INTERACTIONS
   Edit PROJECTS and CERTIFICATES below to plug in your real engineering work!
   ========================================================================== */

const PROJECTS = [
  {
    id: '01',
    addr: '0x01A0',
    title: 'KernelWatch Monitor',
    desc: 'Monitor de telemetría eBPF para servidores Linux: captura CPU, memoria y llamadas al sistema con latencia sub-milisegundo.',
    stack: 'Python · eBPF',
    tags: ['Python', 'Linux', 'eBPF', 'WebSockets', 'Docker'],
    layer: 'KERNEL / OPS',
    status: 'PRODUCTION',
    year: '2026',
    accentDark: '#8ba9c1',
    accentLight: '#4e6f8a',
    bgDark: '#13161a',
    bgLight: '#eaedea',
    moodA: 'rgba(139, 169, 193, 0.14)',
    moodB: 'rgba(196, 178, 138, 0.05)',
    offsetX: -18,
    offsetY: -8,
    terminal: [
      '$ ./kernelwatch --attach sched_switch',
      '<span class="ok">[OK]</span> ringbuf mapped @ 0x01A0 · 0.4ms',
      'CPU 12.8% | MEM 4.1G | IRQ 142/s'
    ],
    svg: `
      <svg viewBox="0 0 420 150" width="100%" height="100%" preserveAspectRatio="none">
        <g stroke="rgba(255,255,255,0.06)" stroke-width="1">
          <line x1="0" y1="35" x2="420" y2="35"/><line x1="0" y1="75" x2="420" y2="75"/><line x1="0" y1="115" x2="420" y2="115"/>
          <line x1="84" y1="0" x2="84" y2="150"/><line x1="168" y1="0" x2="168" y2="150"/><line x1="252" y1="0" x2="252" y2="150"/><line x1="336" y1="0" x2="336" y2="150"/>
        </g>
        <polyline fill="none" stroke="#8ba9c1" stroke-width="2" points="0,110 35,96 72,102 108,68 148,74 185,42 222,60 264,34 305,52 346,28 388,46 420,38"/>
        <polyline fill="none" stroke="rgba(196,178,138,0.65)" stroke-width="1.2" stroke-dasharray="4 4" points="0,124 55,118 115,104 175,92 238,88 302,76 365,80 420,66"/>
        <circle cx="264" cy="34" r="4" fill="#8ba9c1"/>
        <circle cx="346" cy="28" r="4" fill="#dcdce0"/>
      </svg>
    `,
    demo: '#',
    repo: 'https://github.com/becerrallan'
  },
  {
    id: '02',
    addr: '0x02B4',
    title: 'DistriCache Engine',
    desc: 'Motor de caché clave-valor distribuido escrito en C++ con protocolo TCP binario, política LRU y replicación de nodos.',
    stack: 'C++ · TCP',
    tags: ['C++20', 'Sockets TCP', 'LRU Cache', 'Linux Epoll', 'CMake'],
    layer: 'SYSTEMS / NET',
    status: 'OPEN SOURCE',
    year: '2026',
    accentDark: '#7fb4ca',
    accentLight: '#3f7288',
    bgDark: '#121719',
    bgLight: '#e9eef0',
    moodA: 'rgba(127, 180, 202, 0.14)',
    moodB: 'rgba(139, 169, 193, 0.06)',
    offsetX: 22,
    offsetY: 10,
    terminal: [
      '$ dcache-cli SET session:994 "ok" EX 300',
      '<span class="ok">OK</span> (0.14ms) · Shard #02 · Replicas 3/3',
      'HIT_RATIO: 98.7% | EPOLL_CLIENTS: 1,024'
    ],
    svg: `
      <svg viewBox="0 0 420 150" width="100%" height="100%">
        <g stroke="rgba(127,180,202,0.45)" stroke-width="1.2" fill="none">
          <line x1="110" y1="75" x2="210" y2="38"/><line x1="110" y1="75" x2="210" y2="112"/>
          <line x1="210" y1="38" x2="315" y2="75"/><line x1="210" y1="112" x2="315" y2="75"/>
          <line x1="210" y1="38" x2="210" y2="112" stroke-dasharray="3 3"/>
        </g>
        <g fill="#161a1e" stroke="#7fb4ca" stroke-width="1.5">
          <rect x="74" y="57" width="72" height="36" rx="2"/>
          <rect x="174" y="20" width="72" height="36" rx="2"/>
          <rect x="174" y="94" width="72" height="36" rx="2"/>
          <rect x="279" y="57" width="72" height="36" rx="2"/>
        </g>
        <g fill="#dcdce0" font-family="monospace" font-size="10" text-anchor="middle">
          <text x="110" y="79">NODE_00</text><text x="210" y="42">SHARD_A</text>
          <text x="210" y="116">SHARD_B</text><text x="315" y="79">REPLICA</text>
        </g>
      </svg>
    `,
    demo: '#',
    repo: 'https://github.com/becerrallan'
  },
  {
    id: '03',
    addr: '0x03C8',
    title: 'NetScan Auditor',
    desc: 'Escáner de red y auditor de puertos TCP/UDP con huella de servicios, trazado de latencia y reportes automatizados.',
    stack: 'Go · Security',
    tags: ['Go', 'Networking', 'TCP/UDP', 'SecOps', 'CLI'],
    layer: 'SECURITY / NET',
    status: 'VERIFIED',
    year: '2025',
    accentDark: '#c4b28a',
    accentLight: '#8c7853',
    bgDark: '#171614',
    bgLight: '#f0eee8',
    moodA: 'rgba(196, 178, 138, 0.13)',
    moodB: 'rgba(139, 169, 193, 0.05)',
    offsetX: -16,
    offsetY: 12,
    terminal: [
      '$ netscan --cidr 10.0.0.0/24 --syn-fast',
      '<span class="ok">[14 HOSTS]</span> ports open: 22/ssh, 443/tls',
      'FINGERPRINT: OpenSSH 9.6 · RTT 1.2ms'
    ],
    svg: `
      <svg viewBox="0 0 420 150" width="100%" height="100%">
        <g fill="none" stroke="rgba(196,178,138,0.28)" stroke-width="1">
          <circle cx="210" cy="75" r="22"/><circle cx="210" cy="75" r="46"/><circle cx="210" cy="75" r="68"/>
          <line x1="120" y1="75" x2="300" y2="75"/><line x1="210" y1="5" x2="210" y2="145"/>
        </g>
        <path d="M210,75 L268,40 A68,68 0 0,1 278,75 Z" fill="rgba(196,178,138,0.18)"/>
        <circle cx="246" cy="54" r="3.5" fill="#c4b28a"/>
        <circle cx="176" cy="96" r="3" fill="#dcdce0"/>
        <circle cx="232" cy="108" r="3" fill="#8ba9c1"/>
      </svg>
    `,
    demo: '#',
    repo: 'https://github.com/becerrallan'
  },
  {
    id: '04',
    addr: '0x04D2',
    title: 'MiniCompiler Studio',
    desc: 'Compilador educativo con lexer, parser recursivo, visualizador interactivo de árbol AST y generación de bytecode.',
    stack: 'C · TypeScript',
    tags: ['C', 'TypeScript', 'Compiladores', 'AST', 'WebAssembly'],
    layer: 'COMPILERS / CS',
    status: 'LABS',
    year: '2025',
    accentDark: '#a395b8',
    accentLight: '#6d6185',
    bgDark: '#16141a',
    bgLight: '#eeecf2',
    moodA: 'rgba(163, 149, 184, 0.14)',
    moodB: 'rgba(139, 169, 193, 0.05)',
    offsetX: 20,
    offsetY: -10,
    terminal: [
      '$ minic build kernel_math.mc --emit-ast',
      '<span class="ok">[PARSED]</span> 64 tokens · 0 syntax errors',
      'EMIT: 128 bytes IR · exec time 3.8ms'
    ],
    svg: `
      <svg viewBox="0 0 420 150" width="100%" height="100%">
        <g stroke="rgba(163,149,184,0.5)" stroke-width="1.2">
          <line x1="210" y1="28" x2="135" y2="76"/><line x1="210" y1="28" x2="285" y2="76"/>
          <line x1="135" y1="76" x2="92" y2="122"/><line x1="135" y1="76" x2="178" y2="122"/>
          <line x1="285" y1="76" x2="245" y2="122"/><line x1="285" y1="76" x2="328" y2="122"/>
        </g>
        <g fill="#18161f" stroke="#a395b8" stroke-width="1.3">
          <rect x="180" y="14" width="60" height="26" rx="2"/>
          <rect x="105" y="63" width="60" height="26" rx="2"/><rect x="255" y="63" width="60" height="26" rx="2"/>
          <rect x="66" y="110" width="52" height="24" rx="2"/><rect x="152" y="110" width="52" height="24" rx="2"/>
          <rect x="219" y="110" width="52" height="24" rx="2"/><rect x="302" y="110" width="52" height="24" rx="2"/>
        </g>
        <g fill="#dcdce0" font-family="monospace" font-size="9" text-anchor="middle">
          <text x="210" y="30">PROG</text><text x="135" y="79">ASSIGN</text><text x="285" y="79">CALL</text>
          <text x="92" y="125">ID</text><text x="178" y="125">EXPR</text><text x="245" y="125">ARG0</text><text x="328" y="125">ARG1</text>
        </g>
      </svg>
    `,
    demo: '#',
    repo: 'https://github.com/becerrallan'
  },
  {
    id: '05',
    addr: '0x05E6',
    title: 'CloudDeploy Pipeline',
    desc: 'Orquestador de despliegues zero-downtime con contenedores Docker, Nginx reverse proxy y rollback instantáneo desde Git.',
    stack: 'Docker · Nginx',
    tags: ['Docker', 'Nginx', 'Bash', 'GitHub Actions', 'Linux'],
    layer: 'INFRA / DEVOPS',
    status: 'DEPLOYED',
    year: '2025',
    accentDark: '#8ea89b',
    accentLight: '#547364',
    bgDark: '#131715',
    bgLight: '#eaefec',
    moodA: 'rgba(142, 168, 155, 0.14)',
    moodB: 'rgba(196, 178, 138, 0.05)',
    offsetX: -12,
    offsetY: 6,
    terminal: [
      '$ deployctl rollout main --blue-green',
      '<span class="ok">[HEALTH 200]</span> container #42 verified',
      'NGINX UPSTREAM SWITCHED · 0ms DROP'
    ],
    svg: `
      <svg viewBox="0 0 420 150" width="100%" height="100%">
        <g stroke="rgba(142,168,155,0.45)" stroke-width="1.3" fill="none">
          <line x1="95" y1="75" x2="155" y2="75"/><line x1="235" y1="75" x2="295" y2="75"/>
          <path d="M195,50 L195,30 L345,30 L345,50" stroke-dasharray="3 3"/>
        </g>
        <g fill="#151a18" stroke="#8ea89b" stroke-width="1.4">
          <rect x="25" y="52" width="70" height="46" rx="2"/>
          <rect x="155" y="52" width="80" height="46" rx="2"/>
          <rect x="295" y="52" width="96" height="46" rx="2"/>
        </g>
        <g fill="#dcdce0" font-family="monospace" font-size="10" text-anchor="middle">
          <text x="60" y="79">GIT PUSH</text><text x="195" y="79">DOCKER</text><text x="343" y="79">NGINX LIVE</text>
        </g>
      </svg>
    `,
    demo: '#',
    repo: 'https://github.com/becerrallan'
  }
];

const CERTIFICATES = [
  {
    addr: 'MOD_01',
    title: 'Linux Foundation Certified System Administrator (Ejemplo)',
    issuer: 'The Linux Foundation',
    year: '2026',
    category: 'linux',
    credId: 'LFCS-2026-8841',
    desc: 'Administración de sistemas Linux, servicios systemd, almacenamiento, redes, permisos y automatización en consola.',
    url: '#'
  },
  {
    addr: 'MOD_02',
    title: 'AWS Certified Cloud Practitioner (Ejemplo)',
    issuer: 'Amazon Web Services',
    year: '2025',
    category: 'cloud',
    credId: 'AWS-CCP-4920',
    desc: 'Fundamentos de arquitectura en la nube, seguridad IAM, redes VPC, cómputo EC2 y servicios gestionados.',
    url: '#'
  },
  {
    addr: 'MOD_03',
    title: 'CCNA: Introduction to Networks (Ejemplo)',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    category: 'linux',
    credId: 'CISCO-NET-3109',
    desc: 'Arquitectura TCP/IP, enrutamiento, switching, subredes IPv4/IPv6 y diagnóstico de protocolos de red.',
    url: '#'
  },
  {
    addr: 'MOD_04',
    title: 'Docker & Contenedores en Producción (Ejemplo)',
    issuer: 'Platzi / Coursera',
    year: '2025',
    category: 'cloud',
    credId: 'DCK-PROD-7712',
    desc: 'Construcción de imágenes multi-stage, Docker Compose, redes de contenedores y despliegue continuo.',
    url: '#'
  },
  {
    addr: 'MOD_05',
    title: 'Algoritmos y Estructuras de Datos Avanzadas (Ejemplo)',
    issuer: 'Stanford / Coursera',
    year: '2024',
    category: 'dev',
    credId: 'ALG-DS-1904',
    desc: 'Grafos, programación dinámica, árboles balanceados y análisis de complejidad temporal y espacial.',
    url: '#'
  },
  {
    addr: 'MOD_06',
    title: 'Desarrollo Full-Stack Moderno con TypeScript (Ejemplo)',
    issuer: 'Meta / FreeCodeCamp',
    year: '2024',
    category: 'dev',
    credId: 'FS-TS-5503',
    desc: 'Diseño de APIs REST, arquitectura frontend reactiva, pruebas automatizadas y bases de datos relacionales.',
    url: '#'
  }
];

/* ==========================================================================
   SMOOTH SCROLL (LENIS)
   ========================================================================== */

let lenis = null;

function initLenis() {
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
  }

  // Smooth anchor scrolling across header links and CTAs
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      e.preventDefault();
      scrollToTarget(targetEl);
    });
  });
}

function scrollToTarget(el) {
  if (!el) return;
  const offset = el.id === 'proyectos' ? 0 : -92;
  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 1.05 });
  } else {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ==========================================================================
   1. LIVE FICTITIOUS LINUX TELEMETRY HUD
   ========================================================================== */

function initTelemetryHUD() {
  const cpuEl = document.getElementById('hud-cpu');
  const cpuBarEl = document.getElementById('hud-cpu-bar');
  const ramEl = document.getElementById('hud-ram');
  const tempEl = document.getElementById('hud-temp');
  const uptimeEl = document.getElementById('hud-uptime');
  const clockEl = document.getElementById('hero-clock');

  let seconds = 4 * 3600 + 12 * 60 + 38;
  let ram = 4.2;

  function formatUptime(totalSec) {
    const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const s = String(totalSec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }

  function updateLocalClock() {
    if (!clockEl) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    clockEl.textContent = `LOCAL::${hh}:${mm}:${ss}`;
  }

  updateLocalClock();

  setInterval(() => {
    seconds += 1;
    uptimeEl.textContent = formatUptime(seconds);
    updateLocalClock();
  }, 1000);

  setInterval(() => {
    const cpu = (9 + Math.random() * 18).toFixed(1);
    ram = Math.min(7.8, Math.max(3.6, ram + (Math.random() - 0.48) * 0.25));
    const temp = Math.round(41 + Number(cpu) * 0.35);

    cpuEl.textContent = `${cpu}%`;
    cpuBarEl.style.width = `${Math.min(100, Number(cpu) * 2.5)}%`;
    ramEl.textContent = `${ram.toFixed(1)}/16G`;
    tempEl.textContent = `${temp}°C`;
  }, 1800);
}

/* ==========================================================================
   2. ATMOSPHERIC DEPTH GALLERY (SCROLL-LOCKED Z-AXIS TUNNEL)
   ========================================================================== */

let currentDepthIdx = -1;
let refreshDepthTheme = () => {};

function initDepthGallery() {
  const trackEl = document.getElementById('proyectos');
  const viewportEl = document.getElementById('depth-viewport');
  const atmoGlow = document.getElementById('atmo-glow');
  const world = document.getElementById('z-world');
  const navEl = document.getElementById('depth-nav');
  const canvas = document.getElementById('depth-canvas');
  const ctx = canvas.getContext('2d');
  const fillEl = document.getElementById('depth-fill');
  const lockState = document.getElementById('lock-state');
  const hudSection = document.getElementById('hud-section');

  const cards = [];

  PROJECTS.forEach((p, idx) => {
    const card = document.createElement('article');
    card.className = 'z-card';
    card.dataset.index = idx;
    card.innerHTML = `
      <div class="z-card__chrome">
        <span class="z-card__chrome-addr">${p.addr} // ${p.id}</span>
        <span>${p.layer}</span>
      </div>
      <div class="z-card__art">
        <div class="z-card__svg">${p.svg}</div>
        <div class="z-card__terminal">${p.terminal.map((l) => `<div>${l}</div>`).join('')}</div>
        <span class="z-card__inspect-pill">CLICK PARA INSPECCIONAR ↗</span>
      </div>
    `;
    card.addEventListener('click', () => {
      if (idx === currentDepthIdx) openProjectModal(p);
      else scrollToProject(idx);
    });
    world.appendChild(card);
    cards.push(card);

    const navBtn = document.createElement('button');
    navBtn.type = 'button';
    navBtn.className = 'depth-nav__btn';
    navBtn.innerHTML = `<span class="depth-nav__bar"></span><span>${p.id} ${p.title.split(' ')[0]}</span>`;
    navBtn.addEventListener('click', () => scrollToProject(idx));
    navEl.appendChild(navBtn);
  });

  document.getElementById('btn-inspect').addEventListener('click', () => {
    openProjectModal(PROJECTS[Math.max(0, currentDepthIdx)]);
  });

  function scrollToProject(idx) {
    const trackTop = trackEl.offsetTop;
    const scrollable = trackEl.offsetHeight - window.innerHeight;
    const targetY = trackTop + (idx / (PROJECTS.length - 1)) * scrollable;
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 1.05 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }

  // Cipher / scramble text transition
  const GLYPHS = '01ABCDEFXZ_/#';
  let scrambleTimer = null;

  function scrambleText(el, finalText) {
    clearInterval(scrambleTimer);
    let frame = 0;
    const totalFrames = 14;
    scrambleTimer = setInterval(() => {
      frame += 1;
      const locked = Math.floor((frame / totalFrames) * finalText.length);
      let out = '';
      for (let i = 0; i < finalText.length; i++) {
        if (i < locked || finalText[i] === ' ') out += finalText[i];
        else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      el.textContent = out;
      if (frame >= totalFrames) {
        clearInterval(scrambleTimer);
        el.textContent = finalText;
      }
    }, 24);
  }

  function applyDepthMood(p) {
    const isLight = document.documentElement.getAttribute('data-theme') === 'vague-light';
    const accent = isLight ? p.accentLight : p.accentDark;
    viewportEl.style.setProperty('--depth-accent', accent);
    viewportEl.style.backgroundColor = isLight ? p.bgLight : p.bgDark;
    atmoGlow.style.setProperty('--mood-a', p.moodA);
    atmoGlow.style.setProperty('--mood-b', p.moodB);
  }

  refreshDepthTheme = () => {
    const idx = Math.max(0, currentDepthIdx);
    applyDepthMood(PROJECTS[idx]);
  };

  function updateFlankingUI(idx, inTunnel) {
    if (idx === currentDepthIdx) return;
    currentDepthIdx = idx;
    const p = PROJECTS[idx];

    applyDepthMood(p);

    document.getElementById('flank-num').textContent = p.id;
    scrambleText(document.getElementById('flank-title'), p.title);
    document.getElementById('flank-desc').textContent = p.desc;

    document.getElementById('sp-addr').textContent = p.addr;
    document.getElementById('sp-stack').textContent = p.stack;
    document.getElementById('sp-layer').textContent = p.layer;
    document.getElementById('sp-status').textContent = p.status;
    document.getElementById('sp-year').textContent = p.year;
    document.getElementById('sp-repo').href = p.repo;

    if (inTunnel && hudSection) {
      hudSection.textContent = `0x01_DEPTH_${p.id}`;
    }

    document.querySelectorAll('.depth-nav__btn').forEach((btn, i) => {
      btn.classList.toggle('is-active', i === idx);
    });
  }

  // Ambient Z-depth particles + velocity ribbon
  const particles = Array.from({ length: 56 }, () => ({
    x: (Math.random() - 0.5) * 1800,
    y: (Math.random() - 0.5) * 1100,
    z: Math.random() * 1400,
    size: 1 + Math.random() * 1.5
  }));

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  let smoothZ = 0;
  let lastZ = 0;
  let smoothVel = 0;
  let mouseX = 0;
  let mouseY = 0;
  let smoothMX = 0;
  let smoothMY = 0;

  window.addEventListener('pointermove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function drawAmbient(time, vel, p) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const isLight = document.documentElement.getAttribute('data-theme') === 'vague-light';
    const cx = w * 0.5 + smoothMX * 26;
    const cy = h * 0.52 + smoothMY * 18;
    ctx.clearRect(0, 0, w, h);

    const speed = 0.6 + vel * 26;
    particles.forEach((pt) => {
      pt.z -= speed;
      if (pt.z < 10) pt.z = 1400;
      if (pt.z > 1400) pt.z = 10;

      const scale = 520 / pt.z;
      const sx = cx + pt.x * scale;
      const sy = cy + pt.y * scale;
      if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) return;

      const alpha = Math.min(0.38, (1 - pt.z / 1400) * 0.45);
      ctx.fillStyle = isLight
        ? `rgba(24, 24, 27, ${(alpha * 0.65).toFixed(3)})`
        : `rgba(220, 220, 224, ${alpha.toFixed(3)})`;
      ctx.fillRect(sx, sy, pt.size * scale * 0.65, pt.size * scale * 0.65);
    });

    ctx.save();
    ctx.strokeStyle = isLight ? p.accentLight : p.accentDark;
    ctx.globalAlpha = isLight ? 0.2 : 0.14;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const px = w * (0.2 + t * 0.6);
      const wave = Math.sin(t * Math.PI * 2.4 + smoothZ * 1.4 + time * 0.0005) * (26 + Math.abs(vel) * 85);
      const py = cy + wave + smoothMY * 18;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
  }

  function raf(time) {
    if (lenis) lenis.raf(time);

    const rect = trackEl.getBoundingClientRect();
    const scrollable = Math.max(1, trackEl.offsetHeight - window.innerHeight);
    const inViewport = rect.bottom > 0 && rect.top < window.innerHeight;
    const rawProgress = Math.max(0, Math.min(1, -rect.top / scrollable));
    const targetZ = rawProgress * (PROJECTS.length - 1);

    smoothZ += (targetZ - smoothZ) * 0.1;
    const instantVel = smoothZ - lastZ;
    lastZ = smoothZ;
    smoothVel += (instantVel - smoothVel) * 0.14;

    smoothMX += (mouseX - smoothMX) * 0.06;
    smoothMY += (mouseY - smoothMY) * 0.06;

    if (inViewport) {
      fillEl.style.width = `${(rawProgress * 100).toFixed(1)}%`;

      const inTunnel = rect.top <= 10 && rect.bottom >= window.innerHeight - 10;
      if (rawProgress <= 0.003) lockState.textContent = 'READY :: SCROLL PARA ENTRAR AL TÚNEL';
      else if (rawProgress >= 0.995) lockState.textContent = 'UNLOCKED :: CONTINUANDO A 0x02 ↓';
      else lockState.textContent = `LOCKED :: LAYER 0${Math.round(smoothZ) + 1} / 05`;

      const nearestIdx = Math.max(0, Math.min(PROJECTS.length - 1, Math.round(smoothZ)));
      updateFlankingUI(nearestIdx, inTunnel);

      if (inTunnel && hudSection) {
        hudSection.textContent = `0x01_DEPTH_${PROJECTS[nearestIdx].id}`;
        document.querySelectorAll('.nav-link').forEach((link) => {
          link.classList.toggle('is-active', link.dataset.section === 'proyectos');
        });
      }

      const Z_SPACING = 760;
      cards.forEach((card, idx) => {
        const p = PROJECTS[idx];
        const diff = idx - smoothZ;
        const z = -diff * Z_SPACING;
        const breathe = Math.sin(time * 0.0014 + idx * 1.4) * 4;
        const depthFactor = Math.max(0.25, 1 - Math.abs(diff) * 0.25);
        const px = p.offsetX * Math.min(1, Math.abs(diff)) + smoothMX * 22 * depthFactor;
        const py = p.offsetY * Math.min(1, Math.abs(diff)) + breathe + smoothMY * 15 * depthFactor;

        const rotY = smoothMX * 5 + diff * 2.8;
        const rotX = -smoothMY * 3.8 - smoothVel * 30;

        let opacity = 1;
        let blur = 0;
        if (diff > 0) {
          opacity = Math.max(0, 1 - diff * 0.44);
          blur = Math.min(7, diff * 2.4);
        } else {
          const past = -diff;
          opacity = Math.max(0, 1 - past * 1.25);
          blur = Math.min(10, past * 7);
        }

        const isFocal = Math.abs(diff) < 0.42;
        card.classList.toggle('is-focal', isFocal);
        card.style.zIndex = Math.round(100 - Math.abs(diff) * 20);
        card.style.opacity = opacity.toFixed(3);
        card.style.filter = blur > 0.25 ? `blur(${blur.toFixed(1)}px)` : 'none';
        card.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      });

      drawAmbient(time, smoothVel, PROJECTS[nearestIdx]);
    }

    requestAnimationFrame(raf);
  }

  updateFlankingUI(0, false);
  requestAnimationFrame(raf);
}

function openProjectModal(p) {
  document.getElementById('proj-modal-addr').textContent = `${p.addr} :: ${p.layer}`;
  document.getElementById('proj-modal-title').textContent = p.title;
  document.getElementById('proj-modal-meta').textContent = `${p.status} · ${p.year}`;
  document.getElementById('proj-modal-desc').textContent = p.desc;
  document.getElementById('proj-modal-tags').innerHTML = p.tags
    .map((t) => `<span class="tech-tag">${t}</span>`)
    .join('');
  document.getElementById('proj-modal-demo').href = p.demo;
  document.getElementById('proj-modal-repo').href = p.repo;
  openModal('project-modal');
}

/* ==========================================================================
   3. CERTIFICATES GRID + FILTER + DETAIL MODAL
   ========================================================================== */

function renderCertificates(filter = 'all') {
  const grid = document.getElementById('certs-grid');
  const list = filter === 'all'
    ? CERTIFICATES
    : CERTIFICATES.filter((c) => c.category === filter);

  grid.innerHTML = '';

  list.forEach((cert, i) => {
    const card = document.createElement('article');
    card.className = 'cert-card reveal';
    card.style.setProperty('--delay', `${i * 70}ms`);
    card.innerHTML = `
      <div>
        <div class="cert-card__top">
          <span>${cert.addr}</span>
          <span class="cert-verified">● VERIFIED</span>
        </div>
        <h3 class="cert-card__title">${cert.title}</h3>
        <p class="cert-card__issuer">${cert.issuer}</p>
      </div>
      <div class="cert-card__foot">
        <span class="cert-year">${cert.year} · ${cert.credId}</span>
        <button type="button" class="cert-open-btn">Ver módulo →</button>
      </div>
    `;
    card.querySelector('.cert-open-btn').addEventListener('click', () => openCertModal(cert));
    grid.appendChild(card);
  });

  observeReveals();
}

function initCertFilters() {
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderCertificates(btn.dataset.filter);
    });
  });
}

function openCertModal(cert) {
  document.getElementById('cert-modal-addr').textContent = `${cert.addr} :: CREDENCIAL VERIFICADA`;
  document.getElementById('cert-modal-title').textContent = cert.title;
  document.getElementById('cert-modal-issuer').textContent = `${cert.issuer} · ${cert.year}`;
  document.getElementById('cert-modal-desc').textContent = cert.desc;
  document.getElementById('cert-modal-id').textContent = cert.credId;
  document.getElementById('cert-modal-url').href = cert.url;
  openModal('cert-modal');
}

/* ==========================================================================
   4. SCROLL REVEAL & ACTIVE MEMORY BANK TRACKER
   ========================================================================== */

let revealObserver;

function observeReveals() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
  }

  document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
    revealObserver.observe(el);
  });
}

function initSectionTracker() {
  const hudSection = document.getElementById('hud-section');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        const bank = entry.target.dataset.bank;
        if (bank && hudSection && id !== 'proyectos') {
          hudSection.textContent = bank;
        }
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.dataset.section === id);
        });
      });
    },
    { threshold: [0.1, 0.35], rootMargin: '-15% 0px -55% 0px' }
  );

  document.querySelectorAll('.section-observed').forEach((sec) => {
    sectionObserver.observe(sec);
  });
}

/* ==========================================================================
   5. THEME TOGGLE, MODALS, COMMAND PALETTE (Ctrl+K) & COPY EMAIL
   ========================================================================== */

function initTheme() {
  const buttons = document.querySelectorAll('[data-theme-set]');
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    buttons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.themeSet === theme);
    });
    refreshDepthTheme();
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeSet));
  });
}

function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.hidden = false;
  if (lenis) lenis.stop();
  if (id === 'cmd-modal') {
    const input = document.getElementById('cmd-input');
    input.value = '';
    renderCommands('');
    setTimeout(() => input.focus(), 30);
  }
}

function closeAllModals() {
  document.querySelectorAll('.modal-backdrop').forEach((m) => {
    m.hidden = true;
  });
  if (lenis) lenis.start();
}

const COMMANDS = [
  { label: 'cd /inicio', hint: '0x00_BOOT', run: () => scrollToTarget(document.getElementById('inicio')) },
  { label: 'cd /proyectos', hint: '0x01_DEPTH_TUNNEL', run: () => scrollToTarget(document.getElementById('proyectos')) },
  { label: 'lsmod --certificados', hint: '0x02_CERTS', run: () => scrollToTarget(document.getElementById('certificados')) },
  { label: 'cat /proc/stack', hint: '0x03_STACK', run: () => scrollToTarget(document.getElementById('stack')) },
  { label: 'ssh contacto', hint: '0x04_SSH', run: () => scrollToTarget(document.getElementById('contacto')) },
  {
    label: 'theme --toggle',
    hint: 'VAGUE OSCURO / PAPEL',
    run: () => {
      const next = document.documentElement.getAttribute('data-theme') === 'vague' ? 'vague-light' : 'vague';
      document.querySelector(`[data-theme-set="${next}"]`).click();
    }
  },
  { label: 'dmesg', hint: 'VER LOG', run: () => openModal('dmesg-modal') }
];

function renderCommands(query) {
  const list = document.getElementById('cmd-list');
  const q = query.trim().toLowerCase();
  const filtered = COMMANDS.filter(
    (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
  );

  list.innerHTML = '';
  filtered.forEach((cmd) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cmd-item';
    btn.innerHTML = `<span>${cmd.label}</span><span class="cmd-item__hint">${cmd.hint}</span>`;
    btn.addEventListener('click', () => {
      closeAllModals();
      cmd.run();
    });
    li.appendChild(btn);
    list.appendChild(li);
  });
}

function initModalsAndActions() {
  document.getElementById('open-cmd').addEventListener('click', () => openModal('cmd-modal'));
  document.getElementById('open-dmesg').addEventListener('click', () => openModal('dmesg-modal'));
  document.getElementById('cmd-input').addEventListener('input', (e) => renderCommands(e.target.value));

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openModal('cmd-modal');
    } else if (e.key === 'Escape') {
      closeAllModals();
    }
  });

  const copyBtn = document.getElementById('copy-email');
  const copyLabel = document.getElementById('copy-email-label');
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyLabel.textContent = '✓ Correo copiado al portapapeles';
    } catch {
      copyLabel.textContent = email;
    }
    setTimeout(() => {
      copyLabel.textContent = `Copiar correo: ${email}`;
    }, 2200);
  });
}

/* ==========================================================================
   BOOT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initLenis();
  initTelemetryHUD();
  initDepthGallery();
  renderCertificates('all');
  initCertFilters();
  observeReveals();
  initSectionTracker();
  initTheme();
  initModalsAndActions();
});
