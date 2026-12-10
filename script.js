/* ==========================================================================
   PORTFOLIO PROTOTYPE DATA & INTERACTIONS
   Edit the PROJECTS and CERTIFICATES arrays below to plug in your real work!
   ========================================================================== */

const PROJECTS = [
  {
    id: '01',
    code: 'KW',
    addr: '0x01A0',
    title: 'KernelWatch Monitor',
    status: 'PRODUCTION',
    year: '2026',
    desc: 'Monitor de telemetría en tiempo real para servidores Linux con recolección ligera de métricas de CPU, RAM y procesos vía WebSockets.',
    tags: ['Python', 'Linux', 'WebSockets', 'Docker'],
    accent: 'rgba(46, 229, 157, 0.25)',
    snippet: [
      '$ ./kernelwatch --daemon --interval 500ms',
      '→ <span class="hl">[OK]</span> eBPF probe attached to sched_switch',
      '→ CPU: 12.4% | MEM: 3.9 GiB | NET: 42 MB/s'
    ],
    demo: '#',
    repo: 'https://github.com'
  },
  {
    id: '02',
    code: 'DM',
    addr: '0x02B4',
    title: 'DistriCache Engine',
    status: 'OPEN SOURCE',
    year: '2026',
    desc: 'Motor de caché clave-valor distribuido escrito desde cero con política LRU, replicación básica y protocolo TCP binario propio.',
    tags: ['C++', 'Sockets TCP', 'Algoritmos', 'CMake'],
    accent: 'rgba(56, 189, 248, 0.26)',
    snippet: [
      '$ districache-cli SET user:1024 "active" EX 300',
      '→ <span class="hl">OK</span> (0.18ms) · Shard #2 · Replicas: 2/2',
      '→ Hit Ratio: 98.4% | Evictions: 0'
    ],
    demo: '#',
    repo: 'https://github.com'
  },
  {
    id: '03',
    code: 'NX',
    addr: '0x03C8',
    title: 'NetScan Auditor',
    status: 'ACADEMIC',
    year: '2025',
    desc: 'Herramienta CLI y dashboard web para diagnóstico de redes locales, escaneo de puertos, latencia y generación de reportes automatizados.',
    tags: ['TypeScript', 'Node.js', 'Networking', 'React'],
    accent: 'rgba(245, 185, 66, 0.25)',
    snippet: [
      '$ netscan --subnet 192.168.1.0/24 --fast',
      '→ <span class="hl">14 hosts up</span> · 3 servicios HTTP/SSH detectados',
      '→ Reporte exportado en ./out/audit_2025.json'
    ],
    demo: '#',
    repo: 'https://github.com'
  },
  {
    id: '04',
    code: 'CP',
    addr: '0x04D2',
    title: 'MiniCompiler Studio',
    status: 'LABS',
    year: '2025',
    desc: 'Analizador léxico, sintáctico y generador de árbol AST interactivo en el navegador para un lenguaje educativo inspirado en C.',
    tags: ['C', 'TypeScript', 'Compiladores', 'AST'],
    accent: 'rgba(168, 85, 247, 0.26)',
    snippet: [
      '$ minic compile main.mc --emit-ast',
      '→ <span class="hl">Lexer:</span> 48 tokens | <span class="hl">Parser:</span> 0 errors',
      '→ Bytecode listo en 4.2ms'
    ],
    demo: '#',
    repo: 'https://github.com'
  },
  {
    id: '05',
    code: 'CL',
    addr: '0x05E6',
    title: 'CloudDeploy Pipeline',
    status: 'DEVOPS',
    year: '2025',
    desc: 'Plataforma de despliegue automatizado con contenedores Docker, balanceo inverso en Nginx y rollback instantáneo desde Git.',
    tags: ['Docker', 'Nginx', 'GitHub Actions', 'Bash'],
    accent: 'rgba(244, 114, 182, 0.24)',
    snippet: [
      '$ deployctl push main --zero-downtime',
      '→ <span class="hl">Build #42</span> verificado · Healthcheck 200 OK',
      '→ Tráfico migrado a contenedor azul (0ms drop)'
    ],
    demo: '#',
    repo: 'https://github.com'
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
   1. LIVE FICTITIOUS LINUX TELEMETRY HUD
   ========================================================================== */

function initTelemetryHUD() {
  const cpuEl = document.getElementById('hud-cpu');
  const cpuBarEl = document.getElementById('hud-cpu-bar');
  const ramEl = document.getElementById('hud-ram');
  const tempEl = document.getElementById('hud-temp');
  const uptimeEl = document.getElementById('hud-uptime');

  const clockEl = document.getElementById('hero-clock');

  let seconds = 4 * 3600 + 12 * 60 + 38; // Start at 04:12:38 for authentic feel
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
   2. INTERACTIVE DUAL-ARC PROJECT ROULETTE
   ========================================================================== */

let activeIndex = 0;

function getCircularOffset(index, active, total) {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

function initRoulette() {
  const leftWheel = document.getElementById('wheel-left');
  const rightWheel = document.getElementById('wheel-right');
  const dotsWrap = document.getElementById('proj-dots');
  const stage = document.getElementById('roulette-stage');

  // Build left preview cards
  PROJECTS.forEach((proj, idx) => {
    const card = document.createElement('article');
    card.className = 'wheel-card';
    card.dataset.index = idx;
    card.innerHTML = `
      <div class="card-screen" style="--card-accent: ${proj.accent}">
        <div class="card-screen__top">
          <span>[ ${proj.id} :: ${proj.status} ]</span>
          <span>${proj.addr} · ${proj.code}.mod</span>
        </div>
        <div class="card-screen__visual">
          ${proj.snippet.map((line) => `<div>${line}</div>`).join('')}
        </div>
        <div class="card-screen__foot">
          <span>${proj.title}</span>
          <span>${proj.year}</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => setActiveProject(idx));
    leftWheel.appendChild(card);

    // Build mirrored right emblem tile
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'wheel-tile';
    tile.dataset.index = idx;
    tile.setAttribute('aria-label', `Seleccionar ${proj.title}`);
    tile.innerHTML = `
      <span class="wheel-tile__code">${proj.code}</span>
      <span class="wheel-tile__addr">${proj.id}</span>
    `;
    tile.addEventListener('click', () => setActiveProject(idx));
    rightWheel.appendChild(tile);

    // Build indicator dot
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'ctrl-dot';
    dot.setAttribute('aria-label', `Ir al proyecto ${idx + 1}`);
    dot.addEventListener('click', () => setActiveProject(idx));
    dotsWrap.appendChild(dot);
  });

  // Buttons
  document.getElementById('prev-proj').addEventListener('click', () => stepProject(-1));
  document.getElementById('next-proj').addEventListener('click', () => stepProject(1));

  // Keyboard navigation when focused on roulette
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      stepProject(1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      stepProject(-1);
    }
  });

  // Drag vertical interaction on left wheel
  let dragStartY = null;
  leftWheel.addEventListener('pointerdown', (e) => {
    dragStartY = e.clientY;
  });
  window.addEventListener('pointerup', (e) => {
    if (dragStartY === null) return;
    const deltaY = e.clientY - dragStartY;
    dragStartY = null;
    if (Math.abs(deltaY) > 36) {
      stepProject(deltaY < 0 ? 1 : -1);
    }
  });

  renderRoulette(false);
}

function stepProject(delta) {
  const total = PROJECTS.length;
  activeIndex = (activeIndex + delta + total) % total;
  renderRoulette(true);
}

function setActiveProject(idx) {
  if (idx === activeIndex) return;
  activeIndex = idx;
  renderRoulette(true);
}

function renderRoulette(animateText) {
  const total = PROJECTS.length;
  const proj = PROJECTS[activeIndex];

  // Position Left Arc Cards
  document.querySelectorAll('.wheel-card').forEach((card, idx) => {
    const offset = getCircularOffset(idx, activeIndex, total);
    card.dataset.offset = offset;

    const abs = Math.abs(offset);
    const y = offset * 148;
    const x = abs === 0 ? 18 : -22 * abs;
    const rot = offset * -11;
    const scale = abs === 0 ? 1 : abs === 1 ? 0.84 : 0.7;
    const opacity = abs > 1 ? 0 : abs === 1 ? 0.62 : 1;

    card.style.transform = `translate3d(${x}px, calc(-50% + ${y}px), 0) rotate(${rot}deg) scale(${scale})`;
    card.style.opacity = opacity;
    card.style.pointerEvents = abs > 1 ? 'none' : 'auto';
    card.style.zIndex = 10 - abs;
  });

  // Position Right Mirrored Emblem Tiles
  document.querySelectorAll('.wheel-tile').forEach((tile, idx) => {
    const offset = getCircularOffset(idx, activeIndex, total);
    tile.dataset.offset = offset;

    const abs = Math.abs(offset);
    const y = offset * 94;
    const x = abs === 0 ? -16 : 16 * abs;
    const rot = offset * 12;
    const scale = abs === 0 ? 1.08 : abs === 1 ? 0.88 : 0.72;
    const opacity = abs > 2 ? 0 : abs === 2 ? 0.25 : abs === 1 ? 0.68 : 1;

    tile.style.transform = `translate3d(${x}px, calc(-50% + ${y}px), 0) rotate(${rot}deg) scale(${scale})`;
    tile.style.opacity = opacity;
    tile.style.pointerEvents = abs > 2 ? 'none' : 'auto';
  });

  // Update Dots
  document.querySelectorAll('.ctrl-dot').forEach((dot, idx) => {
    dot.classList.toggle('is-active', idx === activeIndex);
  });

  // Update Center Readout with Mechanical Drum Transition
  const titleEl = document.getElementById('proj-title');
  const descEl = document.getElementById('proj-desc');
  const indexEl = document.getElementById('proj-index');
  const statusEl = document.getElementById('proj-status');
  const addrEl = document.getElementById('roulette-addr');
  const chipsEl = document.getElementById('proj-chips');
  const demoEl = document.getElementById('proj-demo');
  const repoEl = document.getElementById('proj-repo');

  const applyContent = () => {
    indexEl.textContent = `N°${proj.id} / ${String(total).padStart(2, '0')}`;
    statusEl.textContent = proj.status;
    addrEl.textContent = `ADDR::${proj.addr}`;
    titleEl.textContent = proj.title;
    descEl.textContent = proj.desc;
    demoEl.href = proj.demo;
    repoEl.href = proj.repo;
    chipsEl.innerHTML = [proj.year, ...proj.tags]
      .map((tag) => `<span class="drum-chip">${tag}</span>`)
      .join('');
    titleEl.classList.remove('is-rolling');
    descEl.style.opacity = '1';
  };

  if (animateText) {
    titleEl.classList.add('is-rolling');
    descEl.style.opacity = '0.2';
    setTimeout(applyContent, 150);
  } else {
    applyContent();
  }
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
        if (bank && hudSection) hudSection.textContent = bank;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.dataset.section === id);
        });
      });
    },
    { threshold: 0.35 }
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
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeSet));
  });
}

function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.hidden = false;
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
}

const COMMANDS = [
  { label: 'cd /inicio', hint: '0x00_BOOT', run: () => location.hash = '#inicio' },
  { label: 'cd /proyectos', hint: '0x01_RING_BUFFER', run: () => location.hash = '#proyectos' },
  { label: 'lsmod --certificados', hint: '0x02_CERTS', run: () => location.hash = '#certificados' },
  { label: 'cat /proc/stack', hint: '0x03_STACK', run: () => location.hash = '#stack' },
  { label: 'ssh contacto', hint: '0x04_SSH', run: () => location.hash = '#contacto' },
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

  // Copy email button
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
  initTelemetryHUD();
  initRoulette();
  renderCertificates('all');
  initCertFilters();
  observeReveals();
  initSectionTracker();
  initTheme();
  initModalsAndActions();
});
