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
    moodB: 'rgba(168, 196, 217, 0.06)',
    offsetX: -18,
    offsetY: -8,
    image: 'assets/projects/01-homestaging.jpg',
    repo: 'https://github.com/becerrallan/ProyectoBaseDeDatos'
  },
  {
    id: '02',
    addr: '0x02B4',
    title: 'Asistente Financiero con IA',
    desc: 'Chatbot desarrollado en Python para WhatsApp durante el Hackathon de Agentes de IA. Gestiona finanzas personales, registra ingresos y egresos y asigna presupuestos personalizados.',
    stack: 'Python · AI Agents',
    tags: ['Python', 'Agentes de IA', 'WhatsApp Bot', 'APIs', 'Automatización'],
    layer: 'AI / BACKEND',
    status: 'HACKATHON IA',
    year: '2026',
    accentDark: '#7fb4ca',
    accentLight: '#3f7288',
    bgDark: '#121719',
    bgLight: '#e9eef0',
    moodA: 'rgba(127, 180, 202, 0.14)',
    moodB: 'rgba(139, 169, 193, 0.06)',
    offsetX: 22,
    offsetY: 10,
    image: 'assets/projects/02-whatsapp-ai.jpg',
    repo: 'https://github.com/becerrallan'
  },
  {
    id: '03',
    addr: '0x03C8',
    title: 'Net-Zero Supply Chain',
    desc: 'Plataforma logística enfocada en sostenibilidad de cadenas de suministro desarrollada en SpaceHACK for Sustainability (ASU), con procesamiento de datos y reconocimiento de participación destacada.',
    stack: 'Data · Sustainability',
    tags: ['Procesamiento de Datos', 'SpaceHACK ASU', 'Supply Chain', 'Innovación'],
    layer: 'DATA / HACKATHON',
    status: 'SPACEHACK ASU',
    year: '2026',
    accentDark: '#8ea89b',
    accentLight: '#547364',
    bgDark: '#131715',
    bgLight: '#eaefec',
    moodA: 'rgba(142, 168, 155, 0.14)',
    moodB: 'rgba(168, 196, 217, 0.06)',
    offsetX: -16,
    offsetY: 12,
    image: 'assets/projects/03-netzero.jpg',
    repo: 'https://github.com/becerrallan'
  },
  {
    id: '04',
    addr: '0x04D2',
    title: 'Laravel Auth & CRUD App',
    desc: 'Aplicación web backend en Laravel (PHP) con rutas protegidas por middleware de autenticación, panel de control Dashboard y gestión REST de usuarios, personas e intereses.',
    stack: 'Laravel · PHP',
    tags: ['Laravel', 'PHP', 'Blade', 'Middleware Auth', 'SQL', 'Vite'],
    layer: 'WEB / SECURITY',
    status: 'BACKEND WEB',
    year: '2026',
    accentDark: '#a8c4d9',
    accentLight: '#3e607a',
    bgDark: '#14161a',
    bgLight: '#ebeff3',
    moodA: 'rgba(168, 196, 217, 0.14)',
    moodB: 'rgba(139, 169, 193, 0.06)',
    offsetX: 20,
    offsetY: -10,
    image: 'assets/projects/04-laravel-auth.jpg',
    repo: 'https://github.com/becerrallan/Ejemploseg'
  },
  {
    id: '05',
    addr: '0x05E6',
    title: '2D Desert Platformer',
    desc: 'Videojuego 2D en Unity y C# ambientado en el desierto: personaje saltando cactus de daño, hongos curativos, coleccionables, bandera meta y HUD de corazones con scripts modulares POO.',
    stack: 'C# · Unity',
    tags: ['C#', 'Unity 2D', 'POO', 'Tilemaps', 'Animaciones'],
    layer: 'GAME DEV / C#',
    status: 'COMPLETED',
    year: '2026',
    accentDark: '#98b3c9',
    accentLight: '#4a6b84',
    bgDark: '#131519',
    bgLight: '#eceff2',
    moodA: 'rgba(152, 179, 201, 0.14)',
    moodB: 'rgba(168, 196, 217, 0.06)',
    offsetX: -12,
    offsetY: 6,
    image: 'assets/projects/05-desert-platformer.jpg',
    repo: 'https://github.com/becerrallan/ProyectoLenguajes'
  },
  {
    id: '06',
    addr: '0x06F0',
    title: 'Ecos del Umbral',
    desc: 'Juego 2D Top-Down de puzzles y exploración dimensional en Unity 6 (URP 2D). Alterna en tiempo real entre el Mundo Real y el Mundo de los Ecos con siluetas fantasma y shaders HLSL.',
    stack: 'Unity 6 · C# · HLSL',
    tags: ['Unity 6 (URP 2D)', 'C#', 'ShaderLab', 'HLSL', 'Game Architecture'],
    layer: 'GAME DEV / SHADERS',
    status: 'UNITY 6',
    year: '2026',
    accentDark: '#a8c4d9',
    accentLight: '#3e607a',
    bgDark: '#13151b',
    bgLight: '#ebeff4',
    moodA: 'rgba(168, 196, 217, 0.14)',
    moodB: 'rgba(139, 169, 193, 0.06)',
    offsetX: 16,
    offsetY: -6,
    image: 'assets/projects/06-ecos-del-umbral.jpg',
    repo: 'https://github.com/becerrallan/EntreDosMundos'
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
      <div class="z-card__media">
        <img class="z-card__img" src="${p.image}" alt="${p.title}" loading="eager" />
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
    const totalEl = document.getElementById('flank-total');
    if (totalEl) totalEl.textContent = `/ ${String(PROJECTS.length).padStart(2, '0')}`;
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
      else if (rawProgress >= 0.995) lockState.textContent = 'UNLOCKED :: CONTINUANDO A 0x01b ↓';
      else lockState.textContent = `LOCKED :: LAYER ${String(Math.round(smoothZ) + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`;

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
        card.style.transform = `perspective(1200px) translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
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
  const imgEl = document.getElementById('proj-modal-img');
  if (imgEl) {
    imgEl.src = p.image;
    imgEl.alt = p.title;
  }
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
      requestAnimationFrame(() => {
        document.querySelectorAll('#certs-grid .cert-card').forEach((c) => {
          c.classList.add('is-visible', 'is-filter-pop');
        });
      });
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
  if (id === 'cv-modal') {
    const wrap = document.getElementById('cv-frame-wrap');
    if (wrap && !wrap.querySelector('iframe')) {
      const iframe = document.createElement('iframe');
      iframe.id = 'cv-iframe';
      iframe.className = 'cv-iframe';
      iframe.title = 'Currículum Vitae de Allan Stalyn Becerra Contreras';
      iframe.src = 'cv/CV-Allan-Becerra.pdf#view=FitH';
      wrap.appendChild(iframe);
    }
  }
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
  const wrap = document.getElementById('cv-frame-wrap');
  if (wrap) wrap.innerHTML = '';
  if (lenis) lenis.start();
}

const COMMANDS = [
  { label: 'cd /inicio', hint: '0x00_BOOT', run: () => scrollToTarget(document.getElementById('inicio')) },
  { label: 'cd /proyectos', hint: '0x01_DEPTH_TUNNEL', run: () => scrollToTarget(document.getElementById('proyectos')) },
  { label: 'lsmod --certificados', hint: '0x02_CERTS', run: () => scrollToTarget(document.getElementById('certificados')) },
  { label: 'cat /proc/stack', hint: '0x03_STACK', run: () => scrollToTarget(document.getElementById('stack')) },
  { label: 'cat /var/log/syslog', hint: '0x03b_TRAYECTORIA', run: () => scrollToTarget(document.getElementById('trayectoria')) },
  { label: 'ssh contacto', hint: '0x04_SSH', run: () => scrollToTarget(document.getElementById('contacto')) },
  {
    label: 'theme --toggle',
    hint: 'VAGUE OSCURO / PAPEL',
    run: () => {
      const next = document.documentElement.getAttribute('data-theme') === 'vague' ? 'vague-light' : 'vague';
      document.querySelector(`[data-theme-set="${next}"]`).click();
    }
  },
  { label: 'cat ~/cv.pdf', hint: 'VER / DESCARGAR CV', run: () => openModal('cv-modal') },
  {
    label: 'cursor --toggle',
    hint: 'SWARM ON / OFF',
    run: () => {
      if (window.__swarmCursor) window.__swarmCursor.toggle();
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
  document.querySelectorAll('[data-open-cv]').forEach((btn) => {
    btn.addEventListener('click', () => openModal('cv-modal'));
  });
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

  // Direct Contact Form via FormSubmit AJAX (GitHub Pages friendly, no backend)
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('cf-status');
  const submitBtn = document.getElementById('cf-submit');
  if (form && statusEl && submitBtn) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('cf-name').value.trim();
      const email = document.getElementById('cf-email').value.trim();
      const message = document.getElementById('cf-message').value.trim();
      const honey = form.querySelector('[name="_honey"]').value;
      if (honey) return;

      statusEl.className = 'ssh-form__status';
      if (!name || !email || !message) {
        statusEl.textContent = 'ERR :: COMPLETA TODOS LOS CAMPOS';
        statusEl.classList.add('is-err');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        statusEl.textContent = 'ERR :: CORREO NO VÁLIDO';
        statusEl.classList.add('is-err');
        return;
      }

      submitBtn.disabled = true;
      statusEl.textContent = 'TX :: ENVIANDO PAQUETE...';

      try {
        const res = await fetch('https://formsubmit.co/ajax/becerraallan2005@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `[Portafolio] Nuevo mensaje de ${name}`,
            _template: 'table'
          })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset();
        statusEl.textContent = 'OK :: MENSAJE ENVIADO (200)';
        statusEl.classList.add('is-ok');
      } catch {
        statusEl.textContent = 'WARN :: SIN RED — USA COPIAR CORREO';
        statusEl.classList.add('is-err');
      } finally {
        submitBtn.disabled = false;
      }
    });
  }
}

/* ==========================================================================
   6. VISUAL POLISH: BOOT PRELOADER, MAGNETIC/HEX, BORDER SPOTLIGHT, PROGRESS BUS
   ========================================================================== */

function initBootPreloader() {
  const curtain = document.getElementById('boot-curtain');
  if (!curtain) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    curtain.classList.add('is-done');
    return;
  }

  const heroFrame = document.querySelector('.hero-frame');
  if (heroFrame) heroFrame.classList.add('hero-stagger-ready');

  const bar = document.getElementById('boot-bar');
  const hexEl = document.getElementById('boot-hex');
  const pctEl = document.getElementById('boot-pct');
  const stageEl = document.getElementById('boot-stage-txt');

  const duration = 700;
  const start = performance.now();

  function frame(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const pct = Math.round(eased * 100);
    const hex = Math.round(eased * 255).toString(16).toUpperCase().padStart(2, '0');
    if (bar) bar.style.width = `${pct}%`;
    if (pctEl) pctEl.textContent = String(pct).padStart(2, '0');
    if (hexEl) hexEl.textContent = `0x${hex}`;
    if (stageEl) stageEl.textContent = t > 0.6 ? 'READY // 0x00_PROFILE' : 'MOUNTING MODULES...';

    if (t < 1) {
      requestAnimationFrame(frame);
    } else {
      setTimeout(() => {
        curtain.classList.add('is-done');
        if (heroFrame) heroFrame.classList.add('hero-stagger-in');
      }, 90);
    }
  }
  requestAnimationFrame(frame);
}

function initHeroPolish() {
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  if (isFinePointer) {
    document.querySelectorAll('.hero__cta .btn, .brand-monogram').forEach((el) => {
      el.classList.add('is-magnetic');
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width * 0.5)) / (r.width * 0.5);
        const dy = (e.clientY - (r.top + r.height * 0.5)) / (r.height * 0.5);
        el.style.transform = `translate3d(${(dx * 5.5).toFixed(1)}px, ${(dy * 4.5).toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  // Fast hex scramble on /PROC/ALLAN_PROFILE rows
  const GLYPHS = '0123456789ABCDEF_X';
  document.querySelectorAll('.spec-row--link dt').forEach((dt) => {
    const original = dt.textContent;
    let timer = null;
    dt.closest('.spec-row--link').addEventListener('pointerenter', () => {
      clearInterval(timer);
      let step = 0;
      const total = 10;
      timer = setInterval(() => {
        step += 1;
        const locked = Math.floor((step / total) * original.length);
        let out = '';
        for (let i = 0; i < original.length; i++) {
          if (i < locked || original[i] === ' ') out += original[i];
          else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        dt.textContent = out;
        if (step >= total) {
          clearInterval(timer);
          dt.textContent = original;
        }
      }, 22);
    });
  });
}

function initBorderSpotlight() {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  window.addEventListener('pointermove', (e) => {
    document.querySelectorAll('.cert-card, .bento-card, .ssh-card').forEach((card) => {
      const r = card.getBoundingClientRect();
      if (
        e.clientX >= r.left - 80 && e.clientX <= r.right + 80 &&
        e.clientY >= r.top - 80 && e.clientY <= r.bottom + 80
      ) {
        card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
      }
    });
  });
}

function initGlobalProgressBus() {
  const fill = document.getElementById('global-progress-fill');
  if (!fill) return;
  function update() {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.max(0, Math.min(100, (window.scrollY / max) * 100));
    fill.style.width = `${pct.toFixed(2)}%`;
    requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* ==========================================================================
   BOOT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initBootPreloader();
  initLenis();
  initTelemetryHUD();
  initDepthGallery();
  renderCertificates('all');
  initCertFilters();
  observeReveals();
  initSectionTracker();
  initTheme();
  initModalsAndActions();
  initHeroPolish();
  initBorderSpotlight();
  initGlobalProgressBus();
});
