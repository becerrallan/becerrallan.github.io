# Portafolio Personal — Ingeniería en Computación (Linux / Vague Edition)

Prototipo en evolución de un portafolio personal con temática Linux / hardware de precisión y paleta **Vague / Steel**.

## Estructura actual
- `index.html` — Cabecera con telemetría simulada (`CPU`, `MEM`, `TEMP`, `UPTIME`, `ADDR`), portada estilo ficha técnica (`/PROC/SYS_PROFILE`), ruleta de proyectos, certificados filtrables, stack técnico y contacto SSH.
- `styles.css` — Tema oscuro/papel Vague (`IBM Plex Sans` + `IBM Plex Mono`), retícula arquitectónica de `1px` y animaciones *scroll reveal*.
- `script.js` — Telemetría simulada, ruleta interactiva de doble arco, filtros de certificados, paleta de comandos (`Ctrl+K`) y modal `dmesg`.

## Vista previa local
```bash
python -m http.server 5173
```
Luego abre `http://127.0.0.1:5173/`.
