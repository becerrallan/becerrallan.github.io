# Portafolio Académico y Profesional — Allan Stalyn Becerra Contreras

Materia: Portafolio Académico de Carrera (Ingeniería en Ciencias de la Computación — UEES) | Periodo: 2026-2 | Estado: En desarrollo activo

> **Sitio web en vivo (GitHub Pages):** [https://becerrallan.github.io](https://becerrallan.github.io)

---

## Estructura Académica por Periodo y Materia

Cada proyecto vive en su propio repositorio independiente. Este repositorio central actúa como **índice académico organizado por periodo/materia** y, a la vez, publica la **interfaz web interactiva del portafolio** mediante GitHub Pages.

| Periodo y Materia | Proyectos Vinculados | Índice |
|---|---|---|
| **2026-1 — Bases de Datos 1** | Home Staging DB System (`ProyectoBaseDeDatos`) | [Abrir índice](./2026-1%20-%20Bases%20de%20Datos%201/README.md) |
| **2026-2 — Bases de Datos 2** | Wellhub DW — Data Warehouse & BI (`wellhub-dw-entrega`) | [Abrir índice](./2026-2%20-%20Bases%20de%20Datos%202/README.md) |
| **2026-2 — Lenguajes de Programación** | Sistema de Solicitudes Estudiantiles (`proyecto-integrador`) · Ecos del Umbral · EjemploSeg (Laravel) · 2D Desert Platformer · Android SQLite Manager · RPG Logic Engine (Prolog) | [Abrir índice](./2026-2%20-%20Lenguajes%20de%20Programaci%C3%B3n/README.md) |

### Hackathons y Proyectos Extracurriculares
- **Luca — Asistente Financiero IA** *(Hackathon de Agentes de IA, 2026)* — [mchavez23MC/asistente-financiero](https://github.com/mchavez23MC/asistente-financiero): Asistente conversacional en Python (FastAPI + WhatsApp + Webapp) para seguimiento financiero, flujo neto y presupuestos.

---

## Capturas / Demo

![Vista principal del portafolio](docs/screenshots/main.png)

![Túnel 3D de proyectos con capturas reales](docs/screenshots/projects-tunnel.png)

![Módulo de certificaciones verificadas AWS y Cisco](docs/screenshots/certs-contact.png)

> [Demo en vivo (GitHub Pages)](https://becerrallan.github.io) | [Perfil de GitHub](https://github.com/becerrallan)

---

## Funcionalidad

- [x] Diseño arquitectónico Linux / Vague Dark & Light con telemetría HUD en tiempo real y paleta de comandos `Ctrl+K` ([Commit `81e9e51`](https://github.com/becerrallan/becerrallan.github.io/commit/81e9e51))
- [x] Túnel 3D interactivo *scroll-locked* con ajuste exacto por proyecto (*snap* sin desenfoque intermedio), capturas reales y modal de inspección ([Commit `8a0092b`](https://github.com/becerrallan/becerrallan.github.io/commit/8a0092b))
- [x] Cursor de partículas 3D en WebGL2 (*Swarm Cursor*) con enmascaramiento SDF alrededor de tarjetas y botones ([Commit `4aeb300`](https://github.com/becerrallan/becerrallan.github.io/commit/4aeb300))
- [x] Módulo de certificaciones oficiales AWS y Cisco con filtros por categoría y verificación directa en Credly ([Commit `973144e`](https://github.com/becerrallan/becerrallan.github.io/commit/973144e))
- [x] Visor interactivo de CV en PDF, línea de tiempo académica (`SYSLOG`), formulario de contacto directo (FormSubmit AJAX) y cambio de idioma en vivo `ES / EN` ([Commit `cc79459`](https://github.com/becerrallan/becerrallan.github.io/commit/cc79459))
- [x] Organización académica por carpetas `Periodo - Nombre de la Materia` con índices vinculados a cada repositorio independiente ([PR #1](https://github.com/becerrallan/becerrallan.github.io/pull/1))

---

## Tecnologías

`HTML5 / CSS3` | `JavaScript (ES6+) / WebGL2` | `Sin dependencias (Vanilla)` | `GitHub Pages`

---

## Ejecución

```bash
# Instrucciones paso a paso para ejecutar localmente
git clone https://github.com/becerrallan/becerrallan.github.io.git
cd becerrallan.github.io

# No requiere instalación de dependencias externas (HTML/CSS/JS estático)
python3 -m http.server 5173
# En Windows también puedes usar: python -m http.server 5173

# Abrir en el navegador:
# http://127.0.0.1:5173/
```

---

## Métricas de Progreso

| Indicador | Valor |
|---|---|
| Commits totales | 29 |
| Issues/PRs fusionados | 0 / 2 ([PR #1](https://github.com/becerrallan/becerrallan.github.io/pull/1), [PR #2](https://github.com/becerrallan/becerrallan.github.io/pull/2)) |
| Cobertura de pruebas | N/A (sitio estático verificado con pruebas visuales desktop/móvil y `node --check`) |
| Última actualización | 2026-12-17 |

---

## Reflexión y Aprendizajes

- **Habilidades desarrolladas:** Diseño de interfaces técnicas de alta precisión con CSS moderno (retícula *Swiss-grid*, `position: sticky`, `overflow-x: clip`, variables CSS para temas oscuro/claro), gráficos en tiempo real con WebGL2/GLSL y gestión profesional de control de versiones con Git/GitHub Pages.
- **Qué funcionó bien:** Reemplazar imágenes conceptuales por capturas reales levantando localmente cada aplicación (JavaFX + PostgreSQL 17, FastAPI/Webapp y vistas Blade/Tailwind), así como el *snap* discreto por proyecto en el Túnel 3D para que las interfaces reales se muestren siempre nítidas y nunca desenfocadas entre pasos.
- **Qué se podría mejorar:** Automatizar pruebas *end-to-end* con Playwright en GitHub Actions para validar enlaces rotos, capturas y renderizado responsivo en cada *Pull Request*, e incorporar métricas en vivo desde la API de GitHub.
- **Conceptos clave aplicados de la materia:** Control de versiones distribuido (ramas, *commits* atómicos con convenciones semánticas, *tags* y *Pull Requests*), documentación técnica reproducible, arquitectura limpia y separación de responsabilidades entre estructura, estilos y lógica.
