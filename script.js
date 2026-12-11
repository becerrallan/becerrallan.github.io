/* ==========================================================================
   PORTFOLIO DATA & INTERACTIONS
   Edit PROJECTS and CERTIFICATES below to plug in your real engineering work!
   ========================================================================== */

const PROJECTS = [
  {
    id: '01',
    addr: '0x01A0',
    title: 'Home Staging DB System',
    desc: 'Sistema de gestión en Java 21 + JavaFX y PostgreSQL 17 para una empresa de home staging. Incluye esquema relacional normalizado, lógica PL/pgSQL y respaldos automatizados.',
    stack: 'Java · PostgreSQL',
    tags: ['Java 21', 'PostgreSQL 17', 'PL/pgSQL', 'JavaFX', 'Maven'],
    layer: 'BACKEND / DATABASE',
    status: 'UEES FINAL',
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
      '$ psql -U postgres -d HomeStaging -f schema.sql',
      '<span class="ok">[OK]</span> 257 registros restaurados · PL/pgSQL active',
      'JDBC_POOL: localhost:5432 | JDK 21 · Maven 3.9'
    ],
    svg: `
      <svg viewBox="0 0 420 150" width="100%" height="100%">
        <g stroke="rgba(139,169,193,0.45)" stroke-width="1.2" fill="none">
          <line x1="120" y1="75" x2="210" y2="38"/><line x1="120" y1="75" x2="210" y2="112"/>
          <line x1="210" y1="38" x2="310" y2="75"/><line x1="210" y1="112" x2="310" y2="75"/>
        </g>
        <g fill="#161a1e" stroke="#8ba9c1" stroke-width="1.4">
          <rect x="44" y="55" width="76" height="40" rx="2"/>
          <rect x="170" y="18" width="84" height="38" rx="2"/>
          <rect x="170" y="94" width="84" height="38" rx="2"/>
          <rect x="308" y="55" width="80" height="40" rx="2"/>
        </g>
        <g fill="#dcdce0" font-family="monospace" font-size="9.5" text-anchor="middle">
          <text x="82" y="78">JAVAFX UI</text><text x="212" y="40">JDBC / DAO</text>
          <text x="212" y="116">PL/pgSQL</text><text x="348" y="78">POSTGRES 17</text>
        </g>
      </svg>
    `,
    repo: 'https://github.com/becerrallan/ProyectoBaseDeDatos'
  },
  {
    id: '02',
    addr: '0x02B4',
    title: 'Laravel Auth & CRUD App',
    desc: 'Aplicación web backend en Laravel (PHP) con rutas protegidas por middleware de autenticación, panel de control Dashboard y gestión REST de usuarios, personas e intereses.',
    stack: 'Laravel · PHP',
    tags: ['Laravel', 'PHP', 'Blade', 'Middleware Auth', 'SQL', 'Vite'],
    layer: 'WEB / SECURITY',
    status: 'BACKEND WEB',
    year: '2026',
    accentDark: '#c4b28a',
    accentLight: '#8c7853',
    bgDark: '#171614',
    bgLight: '#f0eee8',
    moodA: 'rgba(196, 178, 138, 0.13)',
    moodB: 'rgba(139, 169, 193, 0.05)',
    offsetX: 22,
    offsetY: 10,
    terminal: [
      '$ php artisan route:list --middleware=auth',
      '<span class="ok">[PROTECTED]</span> /dashboard · /personas · /intereses',
      'AUTH_GUARD: session | MVC Controllers verified'
    ],
    svg: `
      <svg viewBox="0 0 420 150" width="100%" height="100%">
        <g stroke="rgba(196,178,138,0.45)" stroke-width="1.3" fill="none">
          <line x1="98" y1="75" x2="165" y2="75"/><line x1="255" y1="75" x2="310" y2="42"/>
          <line x1="255" y1="75" x2="310" y2="108"/>
        </g>
        <g fill="#191714" stroke="#c4b28a" stroke-width="1.4">
          <rect x="26" y="54" width="72" height="42" rx="2"/>
          <rect x="165" y="50" width="90" height="50" rx="2"/>
          <rect x="310" y="24" width="84" height="36" rx="2"/>
          <rect x="310" y="90" width="84" height="36" rx="2"/>
        </g>
        <g fill="#dcdce0" font-family="monospace" font-size="9.5" text-anchor="middle">
          <text x="62" y="78">HTTP REQ</text><text x="210" y="78">AUTH GUARD</text>
          <text x="352" y="45">DASHBOARD</text><text x="352" y="111">CRUD REST</text>
        </g>
      </svg>
    `,
    repo: 'https://github.com/becerrallan/Ejemploseg'
  },
  {
    id: '03',
    addr: '0x03C8',
    title: '2D Platformer Engine',
    desc: 'Videojuego 2D desarrollado en Unity con arquitectura orientada a objetos en C#: gestión de estado, salud, colisiones, HUD dinámico, coleccionables y shaders personalizados.',
    stack: 'C# · Unity',
    tags: ['C#', 'Unity', 'OOP', 'ShaderLab', 'HLSL'],
    layer: 'ARCHITECTURE / C#',
    status: 'COMPLETED',
    year: '2026',
    accentDark: '#7fb4ca',
    accentLight: '#3f7288',
    bgDark: '#121719',
    bgLight: '#e9eef0',
    moodA: 'rgba(127, 180, 202, 0.14)',
    moodB: 'rgba(139, 169, 193, 0.06)',
    offsetX: -16,
    offsetY: 12,
    terminal: [
      '$ unity-build --scripts Assets/Scripts/*.cs',
      '<span class="ok">[COMPILED]</span> GameManager · PlayerHealth · HeartsHUD',
      'SHADERS: HLSL/ShaderLab loaded · 60 FPS loop'
    ],
    svg: `
      <svg viewBox="0 0 420 150" width="100%" height="100%" preserveAspectRatio="none">
        <g stroke="rgba(255,255,255,0.06)" stroke-width="1">
          <line x1="0" y1="35" x2="420" y2="35"/><line x1="0" y1="75" x2="420" y2="75"/><line x1="0" y1="115" x2="420" y2="115"/>
          <line x1="84" y1="0" x2="84" y2="150"/><line x1="168" y1="0" x2="168" y2="150"/><line x1="252" y1="0" x2="252" y2="150"/><line x1="336" y1="0" x2="336" y2="150"/>
        </g>
        <g fill="none" stroke="#7fb4ca" stroke-width="1.8">
          <rect x="42" y="102" width="90" height="14"/><rect x="168" y="76" width="95" height="14"/><rect x="294" y="48" width="84" height="14"/>
        </g>
        <path d="M84,100 Q135,45 190,74 Q245,30 326,46" fill="none" stroke="rgba(196,178,138,0.75)" stroke-width="1.4" stroke-dasharray="4 4"/>
        <circle cx="84" cy="96" r="5" fill="#dcdce0"/>
        <circle cx="336" cy="40" r="5" fill="#7fb4ca"/>
      </svg>
    `,
    repo: 'https://github.com/becerrallan/ProyectoLenguajes'
  },
  {
    id: '04',
    addr: '0x04D2',
    title: 'Android SQLite Manager',
    desc: 'Aplicación móvil nativa para Android en Java y Kotlin con base de datos local SQLite, patrón Contract/DbHelper y generación dinámica de tablas y listados.',
    stack: 'Java · SQLite',
    tags: ['Java', 'Kotlin', 'Android SDK', 'SQLite', 'Gradle'],
    layer: 'MOBILE / DATA',
    status: 'ANDROID',
    year: '2026',
    accentDark: '#8ea89b',
    accentLight: '#547364',
    bgDark: '#131715',
    bgLight: '#eaefec',
    moodA: 'rgba(142, 168, 155, 0.14)',
    moodB: 'rgba(196, 178, 138, 0.05)',
    offsetX: 20,
    offsetY: -10,
    terminal: [
      '$ ./gradlew assembleDebug --info',
      '<span class="ok">[SQLITE]</span> FeedReaderDbHelper · DynamicTable ready',
      'ACTIVITIES: MainActivity · Listado | Java + Kotlin'
    ],
    svg: `
      <svg viewBox="0 0 420 150" width="100%" height="100%">
        <g fill="#151a18" stroke="#8ea89b" stroke-width="1.3">
          <rect x="148" y="14" width="124" height="122" rx="4"/>
          <line x1="148" y1="36" x2="272" y2="36" stroke="rgba(142,168,155,0.4)"/>
          <rect x="162" y="48" width="96" height="18" rx="1"/>
          <rect x="162" y="74" width="96" height="18" rx="1"/>
          <rect x="162" y="100" width="96" height="18" rx="1"/>
        </g>
        <g fill="#dcdce0" font-family="monospace" font-size="8.5" text-anchor="middle">
          <text x="210" y="28">SQLITE_TABLE</text>
          <text x="210" y="60">ROW_01 :: SYNC</text>
          <text x="210" y="86">ROW_02 :: SYNC</text>
          <text x="210" y="112">ROW_03 :: SYNC</text>
        </g>
      </svg>
    `,
    repo: 'https://github.com/becerrallan/ProyectoAndroid'
  },
  {
    id: '05',
    addr: '0x05E6',
    title: 'RPG Logic Engine (Prolog)',
    desc: 'Motor de programación lógica en Prolog que modela personajes, misiones, inventarios, armas y reglas de inferencia para evaluar requisitos y resolución de misiones.',
    stack: 'Prolog · Logic',
    tags: ['Prolog', 'Programación Lógica', 'Reglas de Inferencia', 'CS'],
    layer: 'LOGIC / CS',
    status: 'ACADEMIC',
    year: '2026',
    accentDark: '#a395b8',
    accentLight: '#6d6185',
    bgDark: '#16141a',
    bgLight: '#eeecf2',
    moodA: 'rgba(163, 149, 184, 0.14)',
    moodB: 'rgba(139, 169, 193, 0.05)',
    offsetX: -12,
    offsetY: 6,
    terminal: [
      '?- puede_completar(allan, m3).',
      '<span class="ok">true.</span> · regla inferida sobre inventario/armas',
      'KB: personaje/3 · mision/4 · requiere/2'
    ],
    svg: `
      <svg viewBox="0 0 420 150" width="100%" height="100%">
        <g stroke="rgba(163,149,184,0.5)" stroke-width="1.2">
          <line x1="210" y1="28" x2="135" y2="76"/><line x1="210" y1="28" x2="285" y2="76"/>
          <line x1="135" y1="76" x2="92" y2="122"/><line x1="135" y1="76" x2="178" y2="122"/>
          <line x1="285" y1="76" x2="245" y2="122"/><line x1="285" y1="76" x2="328" y2="122"/>
        </g>
        <g fill="#18161f" stroke="#a395b8" stroke-width="1.3">
          <rect x="174" y="14" width="72" height="26" rx="2"/>
          <rect x="98" y="63" width="74" height="26" rx="2"/><rect x="248" y="63" width="74" height="26" rx="2"/>
          <rect x="64" y="110" width="56" height="24" rx="2"/><rect x="150" y="110" width="56" height="24" rx="2"/>
          <rect x="217" y="110" width="56" height="24" rx="2"/><rect x="300" y="110" width="56" height="24" rx="2"/>
        </g>
        <g fill="#dcdce0" font-family="monospace" font-size="8.5" text-anchor="middle">
          <text x="210" y="30">QUERY ?-</text><text x="135" y="79">MISION</text><text x="285" y="79">PERSONAJE</text>
          <text x="92" y="125">REQ_1</text><text x="178" y="125">REQ_2</text><text x="245" y="125">INV</text><text x="328" y="125">ARMA</text>
        </g>
      </svg>
    `,
    repo: 'https://github.com/becerrallan/JuegoProlog'
  }
];

const CERTIFICATES = [
  {
    addr: 'MOD_01',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services Training and Certification',
    year: 'Vence 27 nov 2029',
    category: 'cloud',
    credId: 'AWS · FOUNDATIONAL',
    desc: 'Certificación oficial de AWS que valida conocimientos sólidos en arquitectura en la nube, seguridad IAM, redes VPC, modelo de responsabilidad compartida, cómputo y facturación.',
    url: 'https://www.credly.com/badges/e2284c7d-88ce-4e3f-b736-ed1fc4a651eb/public_url'
  },
  {
    addr: 'MOD_02',
    title: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services Training and Certification',
    year: 'Vence 25 sept 2029',
    category: 'ai-data',
    credId: 'AWS · AI FOUNDATIONAL',
    desc: 'Certificación oficial de AWS en fundamentos de Inteligencia Artificial, Machine Learning, IA generativa, despliegue responsable y servicios de IA en AWS.',
    url: 'https://www.credly.com/badges/c84c0bbf-8057-474c-8215-54078bc17d7d/public_url'
  },
  {
    addr: 'MOD_03',
    title: 'AWS Academy Graduate — Cloud Architecting',
    issuer: 'Amazon Web Services Training and Certification',
    year: 'Emitido 7 dic 2026',
    category: 'cloud',
    credId: 'AWS ACADEMY · BADGE',
    desc: 'Diseño de arquitecturas altamente disponibles, escalables y seguras sobre AWS utilizando buenas prácticas de infraestructura en la nube.',
    url: 'https://www.credly.com/badges/a26994fd-cadf-4bba-8532-783a6b1b1b0f/public_url'
  },
  {
    addr: 'MOD_04',
    title: 'AWS Academy Graduate — Data Engineering',
    issuer: 'Amazon Web Services Training and Certification',
    year: 'Emitido 1 dic 2026',
    category: 'ai-data',
    credId: 'AWS ACADEMY · DATA',
    desc: 'Ingesta, transformación, almacenamiento y canalización de datos en la nube con servicios gestionados de analítica y arquitectura de datos en AWS.',
    url: 'https://www.credly.com/badges/08d517ea-b7dc-4f5a-b466-84086b0e5281/public_url'
  },
  {
    addr: 'MOD_05',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    year: 'Emitido 4 ene 2025',
    category: 'security',
    credId: 'CISCO · VERIFIED',
    desc: 'Fundamentos de ciberseguridad, amenazas y vulnerabilidades comunes, protección de datos, redes seguras y principios de defensa informática.',
    url: 'https://www.credly.com/badges/b31718bc-9df7-48df-bb8c-98fc938d2e30/public_url'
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
  const urlBtn = document.getElementById('cert-modal-url');
  if (cert.url) {
    urlBtn.href = cert.url;
    urlBtn.textContent = 'Verificar Credencial en Credly ↗';
    urlBtn.style.display = 'inline-flex';
  } else {
    urlBtn.style.display = 'none';
  }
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
