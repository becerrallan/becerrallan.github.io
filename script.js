/* ==========================================================================
   DATOS DEL PORTAFOLIO E INTERACCIONES PRINCIPALES
   Idioma oficial de comentarios: Español (según guía técnica del portafolio).
   ========================================================================== */

let currentLang = localStorage.getItem('portfolio-lang') === 'en' ? 'en' : 'es';

const I18N = {
  es: {
    page_title: 'Allan Becerra — Ingeniería en Ciencias de la Computación',
    hud_state: 'DISPONIBLE',
    nav_home: 'Inicio',
    nav_projects: 'Proyectos',
    nav_certs: 'Certificados',
    nav_stack: 'Stack',
    nav_contact: 'Contacto',
    hero_meta_degree: 'UEES · ING. EN CIENCIAS DE LA COMPUTACIÓN',
    hero_kicker: '5TO SEMESTRE · BACKEND · AWS CLOUD · CIBERSEGURIDAD',
    hero_sub_headline: 'Backend, AWS Cloud & Seguridad.',
    hero_bio: 'Estudiante de 5to semestre de <strong>Ingeniería en Ciencias de la Computación (UEES)</strong> con enfoque en <strong>desarrollo backend, APIs, AWS Cloud y ciberseguridad</strong>. Experiencia práctica construyendo sistemas con bases de datos relacionales, scripts y soluciones en hackatones.',
    hero_cta_projects: 'Explorar Proyectos',
    hero_cta_cv: 'Ver / Descargar CV',
    link_email: 'CORREO ↗',
    link_certs: 'CERTIFICADOS ↗',
    spec_edu_k: 'FORMACIÓN',
    spec_edu_v: 'UEES · Ing. Ciencias de la Computación (5to sem.)',
    spec_focus_k: 'ENFOQUE',
    spec_focus_v: 'Backend · AWS Cloud · Ciberseguridad',
    spec_proj_k: '0x01 PROYECTOS',
    spec_proj_v: '07 en túnel 3D · +3 en archivo',
    spec_cert_k: '0x02 CERTIFICADOS',
    spec_cert_v: '05 credenciales AWS & Cisco',
    proj_inspect: 'Inspeccionar Proyecto ↗',
    proj_code: 'Ver Código (GitHub)',
    depth_hint: 'CLICK EN TARJETA PARA DETALLE',
    depth_ready: 'READY :: SCROLL PARA ENTRAR AL TÚNEL',
    depth_unlocked: 'UNLOCKED :: CONTINUANDO A 0x01b ↓',
    card_pill: 'CLICK PARA INSPECCIONAR ↗',
    repo_kicker: '0x01b // LS ~/REPOS :: ARCHIVO ADICIONAL',
    repo_title: 'Otros Proyectos en GitHub',
    repo_all: 'VER TODOS EN GITHUB ↗',
    repo_07_desc: '2026-2 · Lenguajes de Programación — App Android nativa en Java & Kotlin con persistencia SQLite (Contract/DbHelper) y tablas dinámicas.',
    repo_08_desc: '2026-2 · Lenguajes de Programación — Motor de programación lógica declarativa que modela personajes, misiones, inventarios y reglas de inferencia.',
    repo_09_name: 'Portafolio Linux / Vague',
    repo_09_desc: 'Este sitio: túnel 3D en profundidad Z con snap por proyecto, Swarm Cursor WebGL2 con máscara SDF y despliegue en GitHub Pages.',
    certs_kicker: '0x02 // LSMOD :: CERTIFICADOS VERIFICADOS',
    certs_title: 'Módulos & Credenciales',
    filter_all: 'Todos',
    filter_aidata: 'IA & Datos',
    filter_sec: 'Ciberseguridad',
    cert_open: 'Ver módulo →',
    cert_verify: 'Verificar Credencial en Credly ↗',
    stack_kicker: '0x03 // HARDWARE_BUS :: STACK TÉCNICO',
    stack_title: 'Bancos de Habilidades',
    stack_desc: 'Tecnologías organizadas por capas del sistema: desde bajo nivel y sistemas operativos hasta aplicaciones web modernas.',
    bank1_t: 'Lenguajes de Programación',
    bank1_d: 'Desarrollo backend, scripting, lógica y programación orientada a objetos.',
    bank2_t: 'AWS Cloud & Datos',
    bank2_d: 'Arquitectura en la nube, ingeniería de datos e IA fundacional en AWS.',
    bank3_t: 'Frameworks & APIs',
    bank3_d: 'Construcción de APIs, apps web con autenticación, escritorio JavaFX y móvil.',
    bank4_t: 'Bases de Datos & Ciberseguridad',
    bank4_d: 'Modelado relacional, persistencia y fundamentos de seguridad informática.',
    sys_kicker: '0x03b // SYSLOG :: TRAYECTORIA & LOGROS',
    sys_title: 'Formación & Experiencia',
    sys_desc: 'Recorrido académico, hackatones internacionales y reconocimientos técnicos en Ingeniería en Ciencias de la Computación.',
    sys1_date: '2024 — ACTUAL',
    sys1_t: 'Ingeniería en Ciencias de la Computación (5to Semestre)',
    sys1_d: 'Formación en arquitectura de software, bases de datos relacionales (PostgreSQL/SQLite), desarrollo backend, nube AWS y fundamentos de ciberseguridad.',
    sys2_b: 'DISTINCIÓN',
    sys2_t: 'SpaceHACK for Sustainability — Participación Destacada',
    sys2_o: 'Arizona State University (ASU) · Hackathon Internacional',
    sys2_d: 'Ideación y desarrollo de la plataforma logística <em>Net-Zero Supply Chain</em> enfocada en sostenibilidad y análisis de datos bajo presión, obteniendo certificado oficial de participación destacada.',
    sys3_t: 'Hackathon de Agentes de IA',
    sys3_o: 'Asistente Financiero Conversacional en WhatsApp',
    sys3_d: 'Implementación en Python de un agente conversacional capaz de registrar ingresos/egresos y gestionar presupuestos personales en tiempo real desde WhatsApp.',
    sys4_t: 'Bachiller en Ciencias · Diploma Alumno Destacado',
    sys4_d: 'Reconocimiento al desempeño académico sobresaliente al culminar el bachillerato.',
    contact_heading: 'Disponible para nuevos retos.',
    contact_text: 'Backend · AWS Cloud · Ciberseguridad. Usa el formulario o escríbeme directo al correo para prácticas o colaboraciones.',
    contact_cv: 'Ver / Descargar CV (PDF) ↗',
    copy_prefix: 'Copiar correo: ',
    copy_ok: '✓ Correo copiado al portapapeles',
    cf_name_lbl: 'NOMBRE',
    cf_email_lbl: 'CORREO',
    cf_msg_lbl: 'MENSAJE',
    cf_name_ph: 'Tu nombre',
    cf_email_ph: 'tu@correo.com',
    cf_msg_ph: 'Cuéntame sobre el proyecto, práctica u oportunidad...',
    cf_submit: 'Enviar Mensaje',
    cf_err_empty: 'ERR :: COMPLETA TODOS LOS CAMPOS',
    cf_err_email: 'ERR :: CORREO NO VÁLIDO',
    cf_sending: 'TX :: ENVIANDO PAQUETE...',
    cf_ok: 'OK :: MENSAJE ENVIADO (200)',
    cf_warn: 'WARN :: SIN RED — USA COPIAR CORREO',
    footer_copy: '© 2026 Allan Stalyn Becerra Contreras · Ingeniería en Ciencias de la Computación (UEES)'
  },
  en: {
    page_title: 'Allan Becerra — Computer Science Engineering',
    hud_state: 'AVAILABLE',
    nav_home: 'Home',
    nav_projects: 'Projects',
    nav_certs: 'Certificates',
    nav_stack: 'Stack',
    nav_contact: 'Contact',
    hero_meta_degree: 'UEES · COMPUTER SCIENCE ENGINEERING',
    hero_kicker: '5TH SEMESTER · BACKEND · AWS CLOUD · CYBERSECURITY',
    hero_sub_headline: 'Backend, AWS Cloud & Security.',
    hero_bio: '5th-semester <strong>Computer Science Engineering (UEES)</strong> student focused on <strong>backend development, APIs, AWS Cloud, and cybersecurity</strong>. Hands-on experience building relational database systems, automation scripts, and hackathon solutions.',
    hero_cta_projects: 'Explore Projects',
    hero_cta_cv: 'View / Download CV',
    link_email: 'EMAIL ↗',
    link_certs: 'CERTIFICATES ↗',
    spec_edu_k: 'EDUCATION',
    spec_edu_v: 'UEES · Computer Science Eng. (5th sem.)',
    spec_focus_k: 'FOCUS',
    spec_focus_v: 'Backend · AWS Cloud · Cybersecurity',
    spec_proj_k: '0x01 PROJECTS',
    spec_proj_v: '07 in 3D tunnel · +3 in archive',
    spec_cert_k: '0x02 CERTIFICATES',
    spec_cert_v: '05 verified AWS & Cisco badges',
    proj_inspect: 'Inspect Project ↗',
    proj_code: 'View Code (GitHub)',
    depth_hint: 'CLICK CARD FOR DETAILS',
    depth_ready: 'READY :: SCROLL TO ENTER TUNNEL',
    depth_unlocked: 'UNLOCKED :: CONTINUING TO 0x01b ↓',
    card_pill: 'CLICK TO INSPECT ↗',
    repo_kicker: '0x01b // LS ~/REPOS :: MORE REPOSITORIES',
    repo_title: 'More Projects on GitHub',
    repo_all: 'VIEW ALL ON GITHUB ↗',
    repo_07_desc: '2026-2 · Programming Languages — Native Android app in Java & Kotlin with local SQLite persistence (Contract/DbHelper) and dynamic table rendering.',
    repo_08_desc: '2026-2 · Programming Languages — Declarative logic programming engine in Prolog modeling characters, quests, inventories, and inference rules.',
    repo_09_name: 'Linux / Vague Portfolio',
    repo_09_desc: 'This site: snap-locked Z-axis 3D depth tunnel, WebGL2 SDF Swarm Cursor, and GitHub Pages deployment.',
    certs_kicker: '0x02 // LSMOD :: VERIFIED CERTIFICATES',
    certs_title: 'Modules & Credentials',
    filter_all: 'All',
    filter_aidata: 'AI & Data',
    filter_sec: 'Cybersecurity',
    cert_open: 'View module →',
    cert_verify: 'Verify Credential on Credly ↗',
    stack_kicker: '0x03 // HARDWARE_BUS :: TECH STACK',
    stack_title: 'Skill Banks',
    stack_desc: 'Technologies organized by system layer: from backend languages and cloud architecture to databases and security.',
    bank1_t: 'Programming Languages',
    bank1_d: 'Backend development, scripting, logic programming, and object-oriented design.',
    bank2_t: 'AWS Cloud & Data',
    bank2_d: 'Cloud architecture, data engineering pipelines, and foundational AWS AI services.',
    bank3_t: 'Frameworks & APIs',
    bank3_d: 'REST APIs, authenticated web applications, JavaFX desktop tools, and mobile apps.',
    bank4_t: 'Databases & Cybersecurity',
    bank4_d: 'Relational modeling, persistence layers, and cybersecurity foundations.',
    sys_kicker: '0x03b // SYSLOG :: TIMELINE & ACHIEVEMENTS',
    sys_title: 'Education & Experience',
    sys_desc: 'Academic journey, international hackathons, and technical honors in Computer Science Engineering.',
    sys1_date: '2024 — PRESENT',
    sys1_t: 'B.S. in Computer Science Engineering (5th Semester)',
    sys1_d: 'Coursework and practical engineering in software architecture, relational databases (PostgreSQL/SQLite), backend development, AWS Cloud, and cybersecurity.',
    sys2_b: 'DISTINCTION',
    sys2_t: 'SpaceHACK for Sustainability — Notable Participation',
    sys2_o: 'Arizona State University (ASU) · International Hackathon',
    sys2_d: 'Ideated and built the <em>Net-Zero Supply Chain</em> logistics platform focused on sustainability and data analysis under time pressure, earning an official certificate of notable participation.',
    sys3_t: 'AI Agents Hackathon',
    sys3_o: 'Conversational Finance Assistant on WhatsApp',
    sys3_d: 'Built a Python conversational agent capable of logging income/expenses and managing custom personal budgets in real time via WhatsApp.',
    sys4_t: 'High School Science Diploma · Honor Student Award',
    sys4_d: 'Awarded for outstanding academic achievement upon graduation.',
    contact_heading: 'Available for new challenges.',
    contact_text: 'Backend · AWS Cloud · Cybersecurity. Use the form or email me directly for internships or collaborations.',
    contact_cv: 'View / Download CV (PDF) ↗',
    copy_prefix: 'Copy email: ',
    copy_ok: '✓ Email copied to clipboard',
    cf_name_lbl: 'NAME',
    cf_email_lbl: 'EMAIL',
    cf_msg_lbl: 'MESSAGE',
    cf_name_ph: 'Your name',
    cf_email_ph: 'you@email.com',
    cf_msg_ph: 'Tell me about the project, internship, or role...',
    cf_submit: 'Send Message',
    cf_err_empty: 'ERR :: PLEASE FILL ALL FIELDS',
    cf_err_email: 'ERR :: INVALID EMAIL ADDRESS',
    cf_sending: 'TX :: TRANSMITTING PACKET...',
    cf_ok: 'OK :: MESSAGE SENT (200)',
    cf_warn: 'WARN :: OFFLINE — USE COPY EMAIL',
    footer_copy: '© 2026 Allan Stalyn Becerra Contreras · Computer Science Engineering (UEES)'
  }
};

/**
 * Obtiene la cadena traducida correspondiente a una clave del diccionario I18N.
 * @param {string} key - Identificador de la cadena en `I18N`.
 * @returns {string} Texto localizado o la clave original si no existe traducción.
 */
function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.es[key] || key;
}

const PROJECTS = [
  {
    id: '01',
    addr: '0x01A0',
    title: 'Home Staging DB System',
    desc: 'Sistema de gestión en Java 21 + JavaFX y PostgreSQL 17 para una empresa de home staging. Incluye esquema relacional normalizado, lógica PL/pgSQL y respaldos automatizados.',
    descEn: 'Desktop management system built with Java 21, JavaFX, and PostgreSQL 17 for a home staging company. Features a normalized relational schema, PL/pgSQL routines, and automated backup scripts.',
    stack: 'Java · PostgreSQL',
    tags: ['Java 21', 'PostgreSQL 17', 'PL/pgSQL', 'JavaFX', 'Maven'],
    layer: 'BACKEND / DATABASE',
    status: '2026-1 · BASES DE DATOS 1',
    year: '2026',
    accentDark: '#8ba9c1',
    accentLight: '#4e6f8a',
    bgDark: '#13161a',
    bgLight: '#eaedea',
    moodA: 'rgba(139, 169, 193, 0.14)',
    moodB: 'rgba(168, 196, 217, 0.06)',
    offsetX: -18,
    offsetY: -8,
    image: 'assets/projects/01-homestaging.png',
    repo: 'https://github.com/becerrallan/ProyectoBaseDeDatos'
  },
  {
    id: '02',
    addr: '0x02B4',
    title: 'Luca — Asistente Financiero IA',
    titleEn: 'Luca — AI Finance Assistant',
    desc: 'Asistente financiero conversacional en Python (FastAPI + WhatsApp + Webapp) desarrollado en el Hackathon de Agentes de IA. Registra ingresos y egresos, proyecta flujo neto y monitorea presupuestos.',
    descEn: 'Conversational AI finance assistant built with Python (FastAPI, WhatsApp & Webapp) during the AI Agents Hackathon. Logs income/expenses, tracks net cashflow, and monitors custom budgets in real time.',
    stack: 'Python · AI Agents',
    tags: ['Python', 'Agentes de IA', 'WhatsApp Bot', 'APIs', 'Automatización'],
    layer: 'AI / BACKEND',
    status: 'HACKATHON IA · EXTRACURRICULAR',
    year: '2026',
    accentDark: '#7fb4ca',
    accentLight: '#3f7288',
    bgDark: '#121719',
    bgLight: '#e9eef0',
    moodA: 'rgba(127, 180, 202, 0.14)',
    moodB: 'rgba(139, 169, 193, 0.06)',
    offsetX: 22,
    offsetY: 10,
    image: 'assets/projects/02-luca-ai.png',
    repo: 'https://github.com/becerrallan'
  },
  {
    id: '03',
    addr: '0x03C8',
    title: 'Sistema de Solicitudes Estudiantiles',
    titleEn: 'Student Requests Portal',
    desc: 'Proyecto integrador colaborativo en Laravel, PostgreSQL y SWI-Prolog para gestionar trámites académicos desde el portal del estudiante. Como contribuidor (Grupo 4), desarrollé la API del chatbot, persistencia en BD, seguridad, rutas de trámites y verificación de documentos en Prolog.',
    descEn: 'Collaborative capstone web platform built with Laravel, PostgreSQL, and SWI-Prolog for managing academic requests from the student portal. As a contributor (Group 4), I built the chatbot API, database persistence, API security, request routes, and Prolog document verification.',
    stack: 'Laravel · PHP · Prolog',
    tags: ['Laravel', 'PHP', 'SWI-Prolog', 'PostgreSQL', 'Blade', 'API REST'],
    layer: 'FULLSTACK / PROLOG API',
    status: '2026-2 · LENGUAJES DE PROG.',
    year: '2026',
    accentDark: '#8ea89b',
    accentLight: '#547364',
    bgDark: '#131715',
    bgLight: '#eaefec',
    moodA: 'rgba(142, 168, 155, 0.14)',
    moodB: 'rgba(168, 196, 217, 0.06)',
    offsetX: -16,
    offsetY: 12,
    image: 'assets/projects/03-solicitudes-estudiantiles.jpg',
    repo: 'https://github.com/sandbox-lab-david/proyecto-integrador'
  },
  {
    id: '04',
    addr: '0x04D2',
    title: 'Laravel Auth & CRUD App',
    desc: 'Aplicación web backend en Laravel (PHP) con rutas protegidas por middleware de autenticación, panel de control Dashboard y gestión REST de usuarios, personas e intereses.',
    descEn: 'Backend web application built with Laravel (PHP) featuring auth middleware-protected routes, an admin dashboard, and full RESTful CRUD for users, profiles, and interests.',
    stack: 'Laravel · PHP',
    tags: ['Laravel', 'PHP', 'Blade', 'Middleware Auth', 'SQL', 'Vite'],
    layer: 'WEB / SECURITY',
    status: '2026-2 · LENGUAJES DE PROG.',
    year: '2026',
    accentDark: '#a8c4d9',
    accentLight: '#3e607a',
    bgDark: '#14161a',
    bgLight: '#ebeff3',
    moodA: 'rgba(168, 196, 217, 0.14)',
    moodB: 'rgba(139, 169, 193, 0.06)',
    offsetX: 20,
    offsetY: -10,
    image: 'assets/projects/04-laravel-auth.png',
    repo: 'https://github.com/becerrallan/Ejemploseg'
  },
  {
    id: '05',
    addr: '0x05E6',
    title: '2D Desert Platformer',
    desc: 'Videojuego de plataformas 2D en Unity 6 y C# con Tilemaps, obstáculos, hongos curativos, monedas, diamantes, llave, bandera meta y HUD dinámico de 4 corazones con puntaje implementados con scripts modulares POO.',
    descEn: 'Unity 6 2D platformer built with modular OOP C# scripts: tilemaps, hazards, healing mushrooms, coins, diamonds, collectible key, goal flag, and a dynamic 4-heart & score HUD.',
    stack: 'C# · Unity',
    tags: ['C#', 'Unity 2D', 'POO', 'Tilemaps', 'Animaciones'],
    layer: 'GAME DEV / C#',
    status: '2026-2 · LENGUAJES DE PROG.',
    year: '2026',
    accentDark: '#98b3c9',
    accentLight: '#4a6b84',
    bgDark: '#131519',
    bgLight: '#eceff2',
    moodA: 'rgba(152, 179, 201, 0.14)',
    moodB: 'rgba(168, 196, 217, 0.06)',
    offsetX: -12,
    offsetY: 6,
    image: 'assets/projects/05-desert-platformer.png',
    repo: 'https://github.com/becerrallan/ProyectoLenguajes'
  },
  {
    id: '06',
    addr: '0x06F0',
    title: 'Ecos del Umbral',
    desc: 'Juego 2D Top-Down de puzzles y exploración dimensional en Unity 6 (URP 2D). Alterna en tiempo real entre el Mundo Real y el Mundo de los Ecos con siluetas fantasma y shaders HLSL.',
    descEn: '2D top-down dimensional puzzle adventure built in Unity 6 (URP 2D). Real-time switching between the Real World and Echo World with ghost silhouettes and custom HLSL shaders.',
    stack: 'Unity 6 · C# · HLSL',
    tags: ['Unity 6 (URP 2D)', 'C#', 'ShaderLab', 'HLSL', 'Game Architecture'],
    layer: 'GAME DEV / SHADERS',
    status: '2026-2 · LENGUAJES DE PROG.',
    year: '2026',
    accentDark: '#a8c4d9',
    accentLight: '#3e607a',
    bgDark: '#13151b',
    bgLight: '#ebeff4',
    moodA: 'rgba(168, 196, 217, 0.14)',
    moodB: 'rgba(139, 169, 193, 0.06)',
    offsetX: 16,
    offsetY: -6,
    image: 'assets/projects/06-ecos-del-umbral.jpg?v=2',
    repo: 'https://github.com/becerrallan/EntreDosMundos'
  },
  {
    id: '07',
    addr: '0x07A4',
    title: 'Wellhub DW — Data Warehouse & BI',
    desc: 'Data Warehouse con esquema en constelación en PostgreSQL 17, ETL en Pentaho y panel gerencial BI. Como contribuidor, desarrollé el diseño dimensional e implementación física del DW con particionado e histórico SCD Tipo 2.',
    descEn: 'Constellation-schema Data Warehouse in PostgreSQL 17 with Pentaho ETL and a management BI dashboard. As a contributor, I led the dimensional design and physical DW implementation with table partitioning and SCD Type 2 history.',
    stack: 'PostgreSQL · Pentaho · BI',
    tags: ['PostgreSQL 17', 'PL/pgSQL', 'Data Warehouse', 'Pentaho ETL', 'SCD Tipo 2', 'TypeScript'],
    layer: 'DATA WAREHOUSE / BI',
    status: '2026-2 · BASES DE DATOS 2',
    year: '2026',
    accentDark: '#8ba9c1',
    accentLight: '#4e6f8a',
    bgDark: '#13161a',
    bgLight: '#eaedea',
    moodA: 'rgba(139, 169, 193, 0.14)',
    moodB: 'rgba(168, 196, 217, 0.06)',
    offsetX: -14,
    offsetY: 8,
    image: 'assets/projects/07-wellhub-dw.jpg',
    repo: 'https://github.com/AlexGamerylo/wellhub-dw-entrega'
  }
];

const CERTIFICATES = [
  {
    addr: 'MOD_01',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services Training and Certification',
    year: 'Vence 27 nov 2029',
    yearEn: 'Valid until Nov 27, 2029',
    category: 'cloud',
    credId: 'AWS · FOUNDATIONAL',
    desc: 'Certificación oficial de AWS que valida conocimientos sólidos en arquitectura en la nube, seguridad IAM, redes VPC, modelo de responsabilidad compartida, cómputo y facturación.',
    descEn: 'Official AWS certification validating cloud architecture fundamentals, IAM security, VPC networking, shared responsibility model, core compute/storage services, and cloud economics.',
    url: 'https://www.credly.com/badges/e2284c7d-88ce-4e3f-b736-ed1fc4a651eb/public_url'
  },
  {
    addr: 'MOD_02',
    title: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services Training and Certification',
    year: 'Vence 25 sept 2029',
    yearEn: 'Valid until Sep 25, 2029',
    category: 'ai-data',
    credId: 'AWS · AI FOUNDATIONAL',
    desc: 'Certificación oficial de AWS en fundamentos de Inteligencia Artificial, Machine Learning, IA generativa, despliegue responsable y servicios de IA en AWS.',
    descEn: 'Official AWS certification covering Artificial Intelligence, Machine Learning, generative AI fundamentals, responsible AI governance, and AWS managed AI services.',
    url: 'https://www.credly.com/badges/c84c0bbf-8057-474c-8215-54078bc17d7d/public_url'
  },
  {
    addr: 'MOD_03',
    title: 'AWS Academy Graduate — Cloud Architecting',
    issuer: 'Amazon Web Services Training and Certification',
    year: 'Emitido 7 dic 2026',
    yearEn: 'Issued Dec 7, 2026',
    category: 'cloud',
    credId: 'AWS ACADEMY · BADGE',
    desc: 'Diseño de arquitecturas altamente disponibles, escalables y seguras sobre AWS utilizando buenas prácticas de infraestructura en la nube.',
    descEn: 'Hands-on training badge in designing highly available, scalable, and resilient cloud architectures following AWS Well-Architected best practices.',
    url: 'https://www.credly.com/badges/a26994fd-cadf-4bba-8532-783a6b1b1b0f/public_url'
  },
  {
    addr: 'MOD_04',
    title: 'AWS Academy Graduate — Data Engineering',
    issuer: 'Amazon Web Services Training and Certification',
    year: 'Emitido 1 dic 2026',
    yearEn: 'Issued Dec 1, 2026',
    category: 'ai-data',
    credId: 'AWS ACADEMY · DATA',
    desc: 'Ingesta, transformación, almacenamiento y canalización de datos en la nube con servicios gestionados de analítica y arquitectura de datos en AWS.',
    descEn: 'Training badge in cloud data ingestion, transformation, storage, and analytics pipelines using AWS managed data engineering services.',
    url: 'https://www.credly.com/badges/08d517ea-b7dc-4f5a-b466-84086b0e5281/public_url'
  },
  {
    addr: 'MOD_05',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    year: 'Emitido 4 ene 2025',
    yearEn: 'Issued Jan 4, 2025',
    category: 'security',
    credId: 'CISCO · VERIFIED',
    desc: 'Fundamentos de ciberseguridad, amenazas y vulnerabilidades comunes, protección de datos, redes seguras y principios de defensa informática.',
    descEn: 'Verified Cisco credential covering cybersecurity principles, threat landscapes, vulnerabilities, data protection, and network defense fundamentals.',
    url: 'https://www.credly.com/badges/b31718bc-9df7-48df-bb8c-98fc938d2e30/public_url'
  }
];

/* ==========================================================================
   NAVEGACIÓN SUAVE POR ANCLAS NATIVA (SIN INTERCEPTAR LA RUEDA DEL MOUSE)
   Se evita Lenis para preservar el comportamiento nativo de position: sticky
   con overflow-x: clip en navegadores basados en Chromium.
   ========================================================================== */

/**
 * Vincula todos los enlaces internos (`#seccion`) al desplazamiento nativo suave.
 */
function initSmoothAnchors() {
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

/**
 * Desplaza la ventana hacia un elemento objetivo compensando la altura de la cabecera fija.
 * @param {HTMLElement | null} el - Elemento destino del documento.
 */
function scrollToTarget(el) {
  if (!el) return;
  const offset = el.id === 'proyectos' ? 0 : -92;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
  window.scrollTo({ top, behavior: 'smooth' });
}

/* ==========================================================================
   1. TELEMETRÍA SIMULADA EN CABECERA (ESTILO LINUX HUD)
   ========================================================================== */

/**
 * Inicializa el reloj local, el contador de uptime y la telemetría visual de CPU/RAM/TEMP.
 */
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
   2. TÚNEL 3D DE PROYECTOS (PROFUNDIDAD Z CON AJUSTE EXACTO POR PROYECTO)
   ========================================================================== */

let currentDepthIdx = -1;
let refreshDepthTheme = () => {};
let refreshDepthLang = () => {};
let activeCertFilter = 'all';

/**
 * Construye el escenario 3D en eje Z, los controles de salto y el ciclo de animación.
 * Utiliza ajuste entero (`Math.round`) para evitar paradas borrosas entre proyectos.
 */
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
  const jumpBtns = [];
  const total = PROJECTS.length;

  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'depth-jump-btn depth-jump-btn--arrow';
  prevBtn.setAttribute('aria-label', 'Proyecto anterior');
  prevBtn.textContent = '‹';
  prevBtn.addEventListener('click', () => {
    const prev = (Math.max(0, currentDepthIdx) - 1 + total) % total;
    scrollToProject(prev);
  });
  navEl.appendChild(prevBtn);

  PROJECTS.forEach((p, idx) => {
    const card = document.createElement('article');
    card.className = 'z-card';
    card.dataset.index = idx;
    card.innerHTML = `
      <div class="z-card__chrome">
        <span class="z-card__chrome-addr">${p.addr} // ${p.id}</span>
        <span>${p.stack}</span>
        <span>${p.status}</span>
      </div>
      <div class="z-card__media">
        <img class="z-card__img" src="${p.image}" alt="${p.title}" loading="eager" />
        <span class="z-card__inspect-pill">${t('card_pill')}</span>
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
    navBtn.className = 'depth-jump-btn';
    navBtn.dataset.idx = idx;
    navBtn.textContent = p.id;
    navBtn.title = p.title;
    navBtn.addEventListener('click', () => scrollToProject(idx));
    navEl.appendChild(navBtn);
    jumpBtns.push(navBtn);
  });

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'depth-jump-btn depth-jump-btn--arrow';
  nextBtn.setAttribute('aria-label', 'Siguiente proyecto');
  nextBtn.textContent = '›';
  nextBtn.addEventListener('click', () => {
    const next = (Math.max(0, currentDepthIdx) + 1) % total;
    scrollToProject(next);
  });
  navEl.appendChild(nextBtn);

  document.getElementById('btn-inspect').addEventListener('click', () => {
    openProjectModal(PROJECTS[Math.max(0, currentDepthIdx)]);
  });

  function scrollToProject(idx) {
    const trackTop = trackEl.offsetTop;
    const scrollable = Math.max(1, trackEl.offsetHeight - window.innerHeight);
    const targetY = trackTop + (idx / (total - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  // Transición tipo cifrado hexadecimal al cambiar el título activo
  const GLYPHS = '01ABCDEFXZ_/#';
  let scrambleTimer = null;

  function scrambleText(el, finalText) {
    clearInterval(scrambleTimer);
    let frame = 0;
    const totalFrames = 12;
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
    }, 20);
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

  refreshDepthLang = () => {
    const idx = Math.max(0, currentDepthIdx);
    const p = PROJECTS[idx];
    document.getElementById('flank-title').textContent = (currentLang === 'en' && p.titleEn) ? p.titleEn : p.title;
    document.getElementById('flank-desc').textContent = (currentLang === 'en' && p.descEn) ? p.descEn : p.desc;
    document.querySelectorAll('.z-card__inspect-pill').forEach((el) => {
      el.textContent = t('card_pill');
    });
  };

  function updateFlankingUI(idx, inTunnel) {
    if (idx === currentDepthIdx) return;
    currentDepthIdx = idx;
    const p = PROJECTS[idx];

    applyDepthMood(p);

    document.getElementById('flank-num').textContent = `${p.id} / ${String(total).padStart(2, '0')}`;
    const pTitle = (currentLang === 'en' && p.titleEn) ? p.titleEn : p.title;
    const pDesc = (currentLang === 'en' && p.descEn) ? p.descEn : p.desc;
    scrambleText(document.getElementById('flank-title'), pTitle);
    document.getElementById('flank-desc').textContent = pDesc;

    document.getElementById('sp-addr').textContent = p.addr;
    document.getElementById('sp-stack').textContent = p.stack;
    document.getElementById('sp-layer').textContent = p.layer;
    document.getElementById('sp-status').textContent = p.status;
    document.getElementById('sp-year').textContent = p.year;
    document.getElementById('sp-repo').href = p.repo;

    if (inTunnel && hudSection) {
      hudSection.textContent = `0x01_DEPTH_${p.id}`;
    }

    jumpBtns.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === idx);
    });
  }

  // Partículas ambientales en profundidad Z para reforzar la sensación de túnel
  const particles = Array.from({ length: 48 }, () => ({
    x: (Math.random() - 0.5) * 1800,
    y: (Math.random() - 0.5) * 1100,
    z: Math.random() * 1400,
    size: 1 + Math.random() * 1.4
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
    const cx = w * 0.5 + smoothMX * 22;
    const cy = h * 0.45 + smoothMY * 14;
    ctx.clearRect(0, 0, w, h);

    const speed = 0.55 + vel * 28;
    particles.forEach((pt) => {
      pt.z -= speed;
      if (pt.z < 10) pt.z = 1400;
      if (pt.z > 1400) pt.z = 10;

      const scale = 520 / pt.z;
      const sx = cx + pt.x * scale;
      const sy = cy + pt.y * scale;
      if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) return;

      const alpha = Math.min(0.32, (1 - pt.z / 1400) * 0.38);
      ctx.fillStyle = isLight
        ? `rgba(24, 24, 27, ${(alpha * 0.6).toFixed(3)})`
        : `rgba(220, 220, 224, ${alpha.toFixed(3)})`;
      ctx.fillRect(sx, sy, pt.size * scale * 0.65, pt.size * scale * 0.65);
    });
  }

  function raf(time) {
    const rect = trackEl.getBoundingClientRect();
    const scrollable = Math.max(1, trackEl.offsetHeight - window.innerHeight);
    const inViewport = rect.bottom > 0 && rect.top < window.innerHeight;
    const rawProgress = Math.max(0, Math.min(1, -rect.top / scrollable));

    // Ajuste entero exacto: fija siempre un proyecto completo en el centro sin quedar borroso
    const targetIdx = Math.max(0, Math.min(total - 1, Math.round(rawProgress * (total - 1))));
    smoothZ += (targetIdx - smoothZ) * 0.17;
    if (Math.abs(targetIdx - smoothZ) < 0.002) smoothZ = targetIdx;

    const instantVel = smoothZ - lastZ;
    lastZ = smoothZ;
    smoothVel += (instantVel - smoothVel) * 0.16;

    smoothMX += (mouseX - smoothMX) * 0.06;
    smoothMY += (mouseY - smoothMY) * 0.06;

    if (inViewport) {
      fillEl.style.width = `${((targetIdx / (total - 1)) * 100).toFixed(1)}%`;

      const inTunnel = rect.top <= 10 && rect.bottom >= window.innerHeight - 10;
      if (rawProgress <= 0.003) lockState.textContent = t('depth_ready');
      else if (rawProgress >= 0.995) lockState.textContent = t('depth_unlocked');
      else lockState.textContent = `LOCKED :: LAYER ${String(targetIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

      updateFlankingUI(targetIdx, inTunnel);

      if (inTunnel && hudSection) {
        hudSection.textContent = `0x01_DEPTH_${PROJECTS[targetIdx].id}`;
        document.querySelectorAll('.nav-link').forEach((link) => {
          link.classList.toggle('is-active', link.dataset.section === 'proyectos');
        });
      }

      const isNarrow = window.innerWidth < 760;
      const spreadX = isNarrow ? 55 : 300;

      cards.forEach((card, idx) => {
        const diff = idx - smoothZ; // 0 = tarjeta focal activa, >0 = detrás en el túnel, <0 = superada
        const absDiff = Math.abs(diff);
        const dir = idx % 2 === 1 ? 1 : -1;

        let x = 0;
        let y = 0;
        let z = 0;
        let scale = 1;
        let rotY = 0;
        let rotX = 0;
        let opacity = 0;
        let blur = 0;
        let bright = 1;

        if (diff >= -0.04 && diff <= 2.4) {
          // La tarjeta activa (diff ~ 0) se clava al centro sin desplazamiento ni desenfoque
          const tBack = Math.max(0, diff);
          x = dir * Math.min(2.2, tBack) * spreadX;
          y = -tBack * (isNarrow ? 24 : 44);
          z = -tBack * 420;
          scale = Math.max(0.48, 1 - tBack * 0.17);
          rotY = tBack > 0.05 ? -dir * Math.min(11, tBack * 7) : smoothMX * 1.4;
          rotX = tBack > 0.05 ? 0 : -smoothMY * 1.1;
          opacity = Math.max(0, 1 - tBack * 0.34);
          // Zona libre de desenfoque alrededor del plano focal (diff <= 0.28)
          blur = tBack > 0.28 ? Math.min(6.5, (tBack - 0.28) * 2.9) : 0;
          bright = tBack > 0.2 ? Math.max(0.42, 1 - (tBack - 0.2) * 0.26) : 1;
        } else if (diff < -0.04 && diff > -0.95) {
          const past = -diff;
          y = past * 28;
          z = past * 460;
          scale = 1 + past * 0.3;
          opacity = Math.max(0, 1 - past * 1.55);
          blur = past > 0.22 ? (past - 0.22) * 5 : 0;
        }

        const isFocal = idx === targetIdx && absDiff < 0.32;
        card.classList.toggle('is-focal', isFocal);
        card.style.zIndex = String(100 - Math.round(absDiff * 20));
        card.style.opacity = opacity.toFixed(3);
        card.style.filter = (blur > 0.15 || bright < 0.99)
          ? `blur(${blur.toFixed(1)}px) brightness(${bright.toFixed(2)})`
          : 'none';
        card.style.transform = `perspective(1350px) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      });

      drawAmbient(time, smoothVel, PROJECTS[targetIdx]);
    }

    requestAnimationFrame(raf);
  }

  updateFlankingUI(0, false);
  requestAnimationFrame(raf);
}

/**
 * Abre el modal de inspección con la captura real, ficha técnica y enlace al repositorio.
 * @param {object} p - Objeto de proyecto perteneciente al arreglo `PROJECTS`.
 */
function openProjectModal(p) {
  document.getElementById('proj-modal-addr').textContent = `${p.addr} :: ${p.layer}`;
  const imgEl = document.getElementById('proj-modal-img');
  if (imgEl) {
    imgEl.src = p.image;
    imgEl.alt = (currentLang === 'en' && p.titleEn) ? p.titleEn : p.title;
  }
  document.getElementById('proj-modal-title').textContent = (currentLang === 'en' && p.titleEn) ? p.titleEn : p.title;
  document.getElementById('proj-modal-meta').textContent = `${p.status} · ${p.year}`;
  document.getElementById('proj-modal-desc').textContent = (currentLang === 'en' && p.descEn) ? p.descEn : p.desc;
  document.getElementById('proj-modal-tags').innerHTML = p.tags
    .map((t) => `<span class="tech-tag">${t}</span>`)
    .join('');
  document.getElementById('proj-modal-repo').href = p.repo;
  openModal('project-modal');
}

/* ==========================================================================
   3. REJILLA DE CERTIFICADOS, FILTROS POR CATEGORÍA Y MODAL DE CREDENCIAL
   ========================================================================== */

/**
 * Renderiza las tarjetas de certificaciones verificadas filtradas por categoría.
 * @param {string} [filter='all'] - Categoría activa (`all`, `cloud`, `ai-data`, `security`).
 */
function renderCertificates(filter = 'all') {
  activeCertFilter = filter;
  const grid = document.getElementById('certs-grid');
  const list = filter === 'all'
    ? CERTIFICATES
    : CERTIFICATES.filter((c) => c.category === filter);

  grid.innerHTML = '';

  list.forEach((cert, i) => {
    const yearStr = (currentLang === 'en' && cert.yearEn) ? cert.yearEn : cert.year;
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
        <span class="cert-year">${yearStr} · ${cert.credId}</span>
        <button type="button" class="cert-open-btn">${t('cert_open')}</button>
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

/**
 * Muestra el detalle completo de un certificado y su enlace público de verificación en Credly.
 * @param {object} cert - Registro del certificado perteneciente a `CERTIFICATES`.
 */
function openCertModal(cert) {
  const yearStr = (currentLang === 'en' && cert.yearEn) ? cert.yearEn : cert.year;
  document.getElementById('cert-modal-addr').textContent = `${cert.addr} :: VERIFIED CREDENTIAL`;
  document.getElementById('cert-modal-title').textContent = cert.title;
  document.getElementById('cert-modal-issuer').textContent = `${cert.issuer} · ${yearStr}`;
  document.getElementById('cert-modal-desc').textContent = (currentLang === 'en' && cert.descEn) ? cert.descEn : cert.desc;
  document.getElementById('cert-modal-id').textContent = cert.credId;
  const urlBtn = document.getElementById('cert-modal-url');
  if (cert.url) {
    urlBtn.href = cert.url;
    urlBtn.textContent = t('cert_verify');
    urlBtn.style.display = 'inline-flex';
  } else {
    urlBtn.style.display = 'none';
  }
  openModal('cert-modal');
}

/* ==========================================================================
   4. REVELADO PROGRESIVO AL SCROLL Y SEGUIMIENTO DE SECCIÓN ACTIVA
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
   5. SELECTOR DE TEMA, MODALES, PALETA DE COMANDOS (Ctrl+K) Y CONTACTO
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

/**
 * Abre un diálogo modal por su identificador. Para el modal de CV monta dinámicamente
 * el iframe del PDF con el fin de evitar artefactos residuales del compositor en Chromium.
 * @param {string} id - Atributo `id` del contenedor `.modal-backdrop`.
 */
function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.hidden = false;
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

/**
 * Cierra todos los modales visibles y desmonta el iframe del visor de CV.
 */
function closeAllModals() {
  document.querySelectorAll('.modal-backdrop').forEach((m) => {
    m.hidden = true;
  });
  const wrap = document.getElementById('cv-frame-wrap');
  if (wrap) wrap.innerHTML = '';
}

const COMMANDS = [
  { label: 'cd /inicio', hint: '0x00_BOOT', run: () => scrollToTarget(document.getElementById('inicio')) },
  { label: 'cd /proyectos', hint: '0x01_DEPTH_TUNNEL', run: () => scrollToTarget(document.getElementById('proyectos')) },
  { label: 'lsmod --certificados', hint: '0x02_CERTS', run: () => scrollToTarget(document.getElementById('certificados')) },
  { label: 'cat /proc/stack', hint: '0x03_STACK', run: () => scrollToTarget(document.getElementById('stack')) },
  { label: 'cat /var/log/syslog', hint: '0x03b_TRAYECTORIA', run: () => scrollToTarget(document.getElementById('trayectoria')) },
  { label: 'ssh contacto', hint: '0x04_SSH', run: () => scrollToTarget(document.getElementById('contacto')) },
  {
    label: 'lang --toggle',
    hint: 'ES / EN',
    run: () => applyLanguage(currentLang === 'es' ? 'en' : 'es')
  },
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
      copyLabel.textContent = t('copy_ok');
    } catch {
      copyLabel.textContent = email;
    }
    setTimeout(() => {
      copyLabel.textContent = `${t('copy_prefix')}${email}`;
    }, 2200);
  });

  // Envío directo de mensajes vía FormSubmit AJAX (compatible con sitios estáticos en GitHub Pages)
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
        statusEl.textContent = t('cf_err_empty');
        statusEl.classList.add('is-err');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        statusEl.textContent = t('cf_err_email');
        statusEl.classList.add('is-err');
        return;
      }

      submitBtn.disabled = true;
      statusEl.textContent = t('cf_sending');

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
        statusEl.textContent = t('cf_ok');
        statusEl.classList.add('is-ok');
      } catch {
        statusEl.textContent = t('cf_warn');
        statusEl.classList.add('is-err');
      } finally {
        submitBtn.disabled = false;
      }
    });
  }
}

/* ==========================================================================
   6. SELECTOR DE IDIOMA EN VIVO (ES / EN)
   ========================================================================== */

/**
 * Aplica el idioma seleccionado a todos los nodos `data-i18n`, controles dinámicos y persistencia local.
 * @param {'es' | 'en'} lang - Código de idioma objetivo.
 */
function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'es';
  localStorage.setItem('portfolio-lang', currentLang);
  document.documentElement.lang = currentLang;
  document.title = t('page_title');

  const langLbl = document.getElementById('lang-label');
  if (langLbl) langLbl.textContent = currentLang.toUpperCase();

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });

  document.querySelectorAll('[data-i18n-roll]').forEach((el) => {
    const val = t(el.dataset.i18nRoll);
    el.textContent = val;
    el.dataset.text = val;
  });

  // Sincroniza los textos guía del formulario y la etiqueta de copiado de correo
  const nIn = document.getElementById('cf-name');
  const eIn = document.getElementById('cf-email');
  const mIn = document.getElementById('cf-message');
  if (nIn) nIn.placeholder = t('cf_name_ph');
  if (eIn) eIn.placeholder = t('cf_email_ph');
  if (mIn) mIn.placeholder = t('cf_msg_ph');

  const copyBtn = document.getElementById('copy-email');
  const copyLbl = document.getElementById('copy-email-label');
  if (copyBtn && copyLbl) {
    copyLbl.textContent = `${t('copy_prefix')}${copyBtn.dataset.email}`;
  }

  refreshDepthLang();
  renderCertificates(activeCertFilter);
  document.querySelectorAll('#certs-grid .cert-card').forEach((c) => c.classList.add('is-visible'));
}

function initLanguageSwitcher() {
  const btn = document.getElementById('lang-toggle');
  if (btn) {
    btn.addEventListener('click', () => {
      applyLanguage(currentLang === 'es' ? 'en' : 'es');
    });
  }
  applyLanguage(currentLang);
}

/* ==========================================================================
   7. DETALLES VISUALES: PRECARGA BOOT, EFECTO MAGNÉTICO, SPOTLIGHT Y BARRA DE PROGRESO
   ========================================================================== */

/**
 * Ejecuta la cortina breve de arranque (~0.7 s) respetando `prefers-reduced-motion`.
 */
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

  // Efecto rápido de decodificación hexadecimal en las filas interactivas de /PROC/ALLAN_PROFILE
  const GLYPHS = '0123456789ABCDEF_X';
  document.querySelectorAll('.spec-row--link dt').forEach((dt) => {
    let timer = null;
    dt.closest('.spec-row--link').addEventListener('pointerenter', () => {
      clearInterval(timer);
      const original = dt.dataset.i18n ? t(dt.dataset.i18n) : dt.textContent;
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
   INICIALIZACIÓN DEL PORTAFOLIO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initBootPreloader();
  initSmoothAnchors();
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
  initLanguageSwitcher();
});
