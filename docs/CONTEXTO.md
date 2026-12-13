# 💀 The-last-Push-ByJavier · Contexto para retomar el proyecto

> **Para qué sirve este documento:** pégalo (o di "lee `docs/CONTEXTO.md`") al empezar una sesión nueva con la IA. Tiene todo lo hecho, cómo está montado, las reglas que hay que respetar y lo que queda pendiente, sobre todo para **mejorar el Javierómetro**.
>
> Última actualización: 10/12/2026 · Autor: **Shema** (GitHub: `jbalaguersalas`, Ko-fi: `Shema0`)

---

## 1. Enlaces rápidos

| Qué | Dónde |
| --- | --- |
| Repositorio | https://github.com/jbalaguersalas/The-last-Push-ByJavier |
| Web (portada) | https://jbalaguersalas.github.io/The-last-Push-ByJavier/ |
| Demo | https://jbalaguersalas.github.io/The-last-Push-ByJavier/demo/ |
| Juego | https://jbalaguersalas.github.io/The-last-Push-ByJavier/game/ |
| Certificado | https://jbalaguersalas.github.io/The-last-Push-ByJavier/certificate/ |
| **Javierómetro** | https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/ |
| Donaciones | https://ko-fi.com/Shema0 |
| Carpeta local | `Javier-delete`, en tu carpeta de usuario (pendiente de renombrar) |

---

## 2. Qué es

Un homenaje de humor (en **inglés y español**) a **Javier**, un desarrollador cuyo `git push` rompe cualquier proyecto. Es una web estática (GitHub Pages) más un comando de Bash. Lema: **"One `git push`. Zero survivors."**

---

## 3. Todo lo que hay hecho (publicado en `main`)

### Web
- **🏠 Portada** (`index.html`, `home.css`, `home.js`): titular, GIF, tarjetas a cada parte, marcador para arrastrar (🔥 Javierize) y sección de donaciones.
- **💀 Demo** (`demo/`): una web limpia y un panel con 3 niveles de destrucción.
  - `git push` (37 bugs) · `git push --force` (412 bugs) · `☢️ The Last Push`: colores locos, ventanas de error, glitch, consola, lluvia de emojis y **pantalla azul**. Antes pide confirmación por fotosensibilidad.
  - `git revert`: falla a veces. Tras The Last Push el primero falla siempre y el segundo funciona siempre.
  - **📱 Móvil de Javier** (estilo iPhone): 𝕏 de coches, derrapes y Lambos, À Punt Motor en directo y Slack silenciado.
  - Sonidos opcionales.
  - **☠️ Fatality-push**: ojos, arañas, ventanas de error, jumpscare y memes clásicos recreados con CSS (hitmarkers, MLG, logro desbloqueado, DEAL WITH IT, SUBSCRIBE, WASTED, Continuará, Dirigido por). Dura unos 20 s, sin acciones reales; se restaura con un botón o recargando. Sin imágenes con derechos.
- **🕹 Juego "Atrapa a Javier"** (`game/`): tablero de 9 servidores, 30 segundos, combos, daño en producción, récord y rangos.
  - Teclado numérico, ratón o táctil.
  - Caras SVG propias (`game/faces.js`), sin imágenes de terceros. Javier y compañero se distinguen por la etiqueta "JAVIER"/"TEAM" y el borde, no solo por el color.
  - **La página se rompe**: golpear un compañero rompe un nivel más (−15 puntos y 8 % de daño); pillar a Javier repara un nivel; si escapa, sube el daño en producción (12 %). Hay 12 niveles (0 a 11).
  - **Dificultad**: según pasa el tiempo sale más compañero (20 % → 40 %), y en la segunda mitad algunos compañeros llevan cara de Javier.
  - **Fotosensibilidad**: a partir del nivel 6 sale un aviso. "Saltar" activa el modo tranquilo, y `prefers-reduced-motion` también lo activa.
  - **Reto a un amigo** con `?beat=puntos`.
  - Sonidos opcionales.
  - **☠️ Fatality-push**: ojos, arañas, ventanas de error, jumpscare y memes clásicos recreados con CSS (hitmarkers, MLG, logro desbloqueado, DEAL WITH IT, SUBSCRIBE, WASTED, Continuará, Dirigido por). Sin imágenes con derechos.
- **🏅 Certificado** (`certificate/`): "Sobreviví a Javier" dibujado en `<canvas>`, en PNG, en EN/ES y con número de certificado. Se desbloquea con 500 puntos en el juego.
- **📟 Javierómetro** (`meter/`): explicado en detalle en la sección 5.
- **💖 Donaciones**: 3 niveles (3 €, 10 € y 25 €). Hay botón de Ko-fi en la portada y en los README, y botón **Sponsor** en GitHub (`.github/FUNDING.yml`).

### Comando `bin/javier` (Bash)
- `push`, `css <archivo>` (copia "javierizada", nunca sobrescribe), `excuse`, `resolution`, `bugs`, `last-push [--calm]`, `fatality-push` (hackeo falso de unos 20 s: Ctrl+C se burla dos veces y a la tercera sale; solo imprime texto).
- `blame [autor]`: analiza el historial real de git, da el "nivel Javier" e **imprime una insignia para el README**.
- Respeta `NO_COLOR`. Los comandos desconocidos dan error. Se puede cargar con `source` para los tests.

### Repositorio y calidad
- README en inglés y español (697 líneas cada uno). Tiene: Diccionario de Javier, El último push, Muro de la Vergüenza, bugs JAV-001 a JAV-010, preguntas frecuentes, hoja de ruta y más.
- **CI** (`.github/workflows/ci.yml`): ESLint (con `no-unsanitized`), Prettier, **59 tests** (`node:test`), ShellCheck y `npm audit`.
- **Javier bot** (`javier-bot.yml`): responde a los issues nuevos con un número JAV-xxx y una excusa. Probado.
- **Seguridad:**
  - Rama `main` protegida (la CI es obligatoria y no se permite force push) y Dependabot activo.
  - `SECURITY.md` y reporte privado de vulnerabilidades activado.
  - Las Actions están fijadas por SHA.
- **Licencia MIT** © 2026 Shema.

---

## 4. Arquitectura y reglas que hay que respetar

```text
index.html, home.css, home.js   Portada
demo/          index.html + demo.css + js/ (main, meltdown, phone, content)
game/          game.js (pantalla) + game-logic.js (reglas puras, con tests)
certificate/   certificate.js + validation.js (con tests)
meter/         rules.js (nota) + scan.js (lee la página) + widget.js/.css (insignia) + page.js (web)
shared/        theme.css · utils.js · sound.js · support.js · support-section.js
javier.css     El CSS que rompe cualquier web
bin/javier     El comando
tests/         node:test
```

**Reglas, no negociables:**
1. **Sin frameworks, sin paso de compilación y sin dependencias en la web.** Solo HTML, CSS y módulos JS.
2. **CSP estricta en cada página**: nada de scripts ni estilos en línea, nada de `eval` ni peticiones externas (`connect-src 'none'`).
3. **Nunca `innerHTML`.** El DOM se crea con `el()` de `shared/utils.js` y `textContent`. ESLint lo bloquea.
4. **Todo en inglés y español.**
5. **Accesible:** teclado, lectores de pantalla, `prefers-reduced-motion` y sin depender solo del color.
6. **La lógica, en funciones puras con tests** (`*-logic.js`, `rules.js`, `validation.js`…).
7. **Nada se publica sin pasar la CI:** se trabaja en una rama, se abre una PR, la CI pasa y entonces se hace merge.
8. **Nos aplicamos el cuento:** todas las páginas sacan **0 % en el Javierómetro**, menos la demo, que está rota a propósito.

**Comandos:**
```bash
npm run check    # lint + formato + tests (lo mismo que la CI)
npm run format   # arregla el formato
```

---

## 5. 📟 El Javierómetro, a fondo (para mejorarlo)

**Idea:** como SonarQube, pero al revés. **0 % javierizado = perfecto**, 100 % = Javier estuvo aquí. Sirve para **cualquier web o portfolio**.

### Cómo se usa
```html
<!-- Antes de </body>. Opciones: data-position="bottom-left", data-lang="es" -->
<script type="module" src="https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/widget.js"></script>
```
Sale una insignia en la esquina (**💀 0% javierized**). Al pulsarla se abre un panel con la nota (A+ a F) y cada fallo con la excusa de Javier. Tiene un botón **Volver a analizar**.

Insignia para el README: `javier blame` la imprime con la nota real, o se crea en la página del Javierómetro:
`[![javierized](https://img.shields.io/badge/javierized-0%25-22c55e)](https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/)`

### Cómo funciona
- **`scan.js`** lee la página **solo en el navegador** (`scanPage(document, { ignore, consoleErrors })`) y devuelve una lista de números (`PageFacts`). `findProblems` devuelve los elementos que fallan, para poder señalarlos.
- **`rules.js`** convierte esos números en una nota con `analyse(facts)`, que devuelve `{ score, grade, issues }`. Cada fallo trae su consejo (`fix`). Es una función pura, con tests.
- **`widget.js`** monta la insignia en un **Shadow DOM** (no toca los estilos de la web que lo usa) y carga `widget.css` desde un archivo, así que funciona aunque la web tenga una CSP estricta. No envía nada.

### Las 14 reglas y su peso (suman 100)
| id | Qué revisa | Peso |
| --- | --- | --- |
| `alt` | Imágenes sin `alt` | 12 |
| `names` | Botones o enlaces sin nombre | 12 |
| `important` | `!important` en el CSS propio | 12 |
| `labels` | Campos sin etiqueta | 10 |
| `comic` | Comic Sans | 8 |
| `h1` | Ninguno o más de un `<h1>` | 6 |
| `lang` | Sin `<html lang>` | 6 |
| `viewport` | Sin viewport para móvil | 6 |
| `headings` | Títulos que se saltan niveles | 5 |
| `title` | Sin `<title>` | 5 |
| `inline` | `style="..."` | 5 |
| `errors` | Errores en la consola | 5 |
| `blank` | `target=_blank` sin `noopener` | 4 |
| `http` | Recursos `http://` en una web `https` | 4 |

**Notas:** A+ = 0 % · A ≤ 10 · B ≤ 25 · C ≤ 45 · D ≤ 70 · F ≤ 100. Los colores están en `GRADES` (`rules.js`) y en `meter.css`, y hay un test que comprueba que coinciden.

### Limitaciones actuales (punto de partida para mejorarlo)
- Analiza **solo la página abierta**, no la web entera.
- Solo cuenta los errores de consola que ocurren **después** de cargar el widget.
- No puede leer el CSS de otros dominios (por ejemplo, de un CDN).
- No mide contraste de color, velocidad, SEO, tamaño de imágenes ni accesibilidad avanzada.
- En webs hechas con React, Vue y similares hay que pulsar **Volver a analizar** después de cambiar de sección.

### Ideas para mejorarlo (ordenadas por impacto)
1. **Marcador del Javierómetro:** analizar **cualquier web** sin instalar nada, igual que el 🔥 Javierize.
2. **Más reglas:**
   - Contraste de color bajo.
   - Imágenes enormes o sin `width`/`height` (la página salta al cargar).
   - Enlaces rotos con `href="#"`.
   - Formularios sin `autocomplete`.
   - Sin `meta description`.
   - `console.log` olvidados.
   - Fuentes de más de 3 familias.
   - Textos de enlace tipo "click aquí".
   - IDs duplicados.
3. ~~**Resaltar en la página** el elemento que falla~~ ✅ Hecho: botón "Ver dónde" (máx. 50 recuadros, dibujados en el Shadow DOM). Solo en las reglas con elementos concretos (`alt`, `names`, `labels`, `inline`, `comic`, `blank`, `http`).
4. ~~**Cómo arreglarlo:** un consejo corto en cada fallo~~ ✅ Hecho (campo `fix` EN/ES en cada regla). Falta un ejemplo de código.
5. **Informe compartible:** "Mi portfolio: 4 % javierizado (A)", con enlace, imagen y certificado del Javierómetro.
6. **Modo CI / CLI:** `npx javierometro https://miweb.com` con Playwright, que falle si pasa de X %. Como un "quality gate" de SonarQube, pero al revés.
7. **Historial:** guardar la nota en `localStorage` y mostrar "↓ 12 % desde la última vez".
8. **Insignia dinámica real** que se actualice sola (ahora mismo es estática, con shields.io).
9. **Monetización opcional:** informe completo en PDF o análisis de toda la web como servicio de pago, manteniendo gratis el widget básico.
10. **Probarlo en el portfolio de Shema** (carpeta local `Portfolio`) para sacar casos reales.

---

## 6. Trabajo a medias

### Rama `feature/polish` (en GitHub, **no publicada**, pasa los 65 tests)
- **Hecho:**
  - Portada rediseñada con **selector de idioma EN/ES** (`shared/lang.js`) para no repetir el texto.
  - Marcador en vivo (push de hoy, tests escritos: 0, disponibilidad 99,9 % → 0 %, frases de Javier).
  - **Detector de viernes** (`shared/delight.js`).
  - Al escribir "javier" o "push" pasa algo, el título de la pestaña cambia al irte y hay un mensaje en DevTools.
  - GIFs entre un 25 % y un 40 % más ligeros.
- **Falta:**
  - Poner el selector de idioma y la barra de navegación nueva en **juego, certificado, Javierómetro y demo**.
  - La revisión grande del README.
- Para retomarla: `git switch feature/polish`.

### Ideas para el README (de la revisión de diseño hecha con Claude Opus)
- Poner primero la parte de humor y después las herramientas. Mover las tablas largas a bloques `<details>`.
- Sustituir el índice de 22 líneas por una sola línea, y bajar las insignias reales al final.
- **8 secciones nuevas de humor:**
  - Códigos HTTP según Javier.
  - El `.gitconfig` de Javier (`yolo = push --force`).
  - Transcripción de un daily stand-up.
  - Versionado semántico `FRIDAY.HOTFIX.PANIC`.
  - Conversor de estimaciones ("5 minutos" = 1 sprint).
  - La plantilla de pull request de Javier.
  - `status.javier.dev`.
  - Las aptitudes de LinkedIn de Javier.

---

## 7. Pendiente que solo puede hacer Shema
- **Subir la imagen para compartir:** GitHub → Settings → General → Social preview → `assets/social-preview.png`. No se puede hacer por API.
- Opcional: en la página de Ko-fi, añadir una línea sobre el proyecto con el enlace al repo.
- **Cambio de ordenador:** se está trabajando en el portátil del bootcamp, que hay que devolver, y el Claude de pago caduca al acabar el bootcamp. La guía para migrar OpenCode y OmniRoute a su PC sin llevarse credenciales ni dejar rastro está en `~/.config/opencode/MIGRAR-A-MI-PC.md` (fuera del repo, a propósito). Sin Claude: `node ~/.config/opencode/modo-ia.mjs sin-claude`.

---

## 8. Cómo pedirlo la próxima vez (ejemplos)
- *"Lee `docs/CONTEXTO.md` y mejora el Javierómetro con el marcador y la opción de resaltar fallos."*
- *"Lee `docs/CONTEXTO.md` y termina la rama `feature/polish`."*
- *"Lee `docs/CONTEXTO.md` y pásale el Javierómetro a mi portfolio (carpeta `Portfolio`) sin modificarlo."*
