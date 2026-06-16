# Proyecto React — Landing y Comunidad

Este repositorio contiene la versión migrada a React/Vite de la landing y la sección "Comunidad" con:

- Carrusel accesible (componente stateful).
- Tres formularios controlados: Registro, Login y Contacto (separados en pestañas accesibles).
- Lógica compartida vía `AppContext` (registro, login, contactos) con fallback a `localStorage`.
- Preparación para integración con Supabase (`.env.example` y `SUPABASE_SETUP.md`).
- Evidencias y prompts IA en `ia_consultas.txt` y mapeo de rúbrica en `RUBRICA_MAP.md`.

## Instalación y ejecución

Instalar dependencias y ejecutar en desarrollo:

```bash
npm install
npm run dev
```

Build de producción:

```bash
npm run build
# vista previa de la build
npm run preview
```

## Variables de entorno (Supabase)

Copia `.env.example` a `.env` y añade tus claves locales si vas a usar Supabase:

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

Reinicia el servidor de desarrollo después de modificar `.env`.

## Checklist para puntuación máxima

Las evidencias están incluidas y mapeadas en `RUBRICA_MAP.md`. A continuación un resumen de verificación rápida que debes revisar antes de enviar:

- [x] Carrusel stateful sin manipulación directa del DOM — `src/components/Carousel.jsx`
- [x] Estructura semántica (`header`, `main`, `section`, `nav`, `footer`) — `src/components/LandingReact.jsx`
- [x] Tres formularios controlados con labels accesibles — `src/components/RegistrationForm.jsx`, `src/components/LoginForm.jsx`, `src/components/ContactForm.jsx`
- [x] Interfaz tabulada accesible que separa formularios — `src/components/FormsMenu.jsx`
- [x] Validación cliente y sanitización básica (`escapeHtml`) — formularios mencionados
- [x] Gestión de estado y lógica compartida (`AppContext.jsx`)
- [x] Evidencia de prompts IA — `ia_consultas.txt`
- [x] Documentación Supabase y `.env.example` — `SUPABASE_SETUP.md`, `.env.example`

Si quieres la máxima puntuación, asegúrate de:

- Añadir `.env` con las claves de Supabase (si se evalúa la integración) o indicar en la entrega que la solución usa fallback a `localStorage` para pruebas offline.
- Probar en `http://localhost:5173` y capturar pantallazos si la rúbrica exige evidencia visual.

## Empaquetado para entrega

Para crear un ZIP listo para subir (excluyendo `node_modules` y `.git`), desde la raíz del proyecto en Windows PowerShell:

```powershell
$items = Get-ChildItem -Path . -Force | Where-Object { $_.Name -ne 'node_modules' -and $_.Name -ne '.git' }
Compress-Archive -Path ($items | ForEach-Object FullName) -DestinationPath ..\Proyecto-react-frontend-submission.zip -Force
```

En Linux/macOS (desde la raíz del proyecto):

```bash
zip -r ../Proyecto-react-frontend-submission.zip . -x "node_modules/*" ".git/*"
```

## Archivos importantes (evidencia)

- `RUBRICA_MAP.md` — mapeo punto a punto de la rúbrica con enlaces a archivos.
- `ia_consultas.txt` — prompts usados durante el desarrollo.
- `SUPABASE_SETUP.md` — instrucciones para configurar Supabase.

---
Si quieres, puedo:

- Ejecutar pruebas E2E contra Supabase si pegas las claves de `VITE_SUPABASE_*` o si subes un `.env` temporal.
- Generar capturas automáticas de las vistas principales para adjuntar como evidencia.

Indica qué prefieres y lo hago.
