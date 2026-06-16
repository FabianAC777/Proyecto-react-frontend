# Mapeo de la rúbrica — Evidencias

Este documento enlaza cada criterio implementado con la evidencia (archivos del proyecto).

## Resumen rápido
- Carrusel stateful sin manipulación directa del DOM: [src/components/Carousel.jsx](src/components/Carousel.jsx)
- Estructura semántica (`header`, `main`, `section`, `nav`, `footer`): [src/components/LandingReact.jsx](src/components/LandingReact.jsx)
- Tres formularios controlados con validación y sanitización: [src/components/RegistrationForm.jsx](src/components/RegistrationForm.jsx), [src/components/LoginForm.jsx](src/components/LoginForm.jsx), [src/components/ContactForm.jsx](src/components/ContactForm.jsx)
- Interfaz tabulada accesible (separa los formularios): [src/components/FormsMenu.jsx](src/components/FormsMenu.jsx)
- Gestión de estado y lógica (registro, login, contacto, fallback local): [src/context/AppContext.jsx](src/context/AppContext.jsx)
- Sanitización / medidas cliente: `escapeHtml` en formularios; honeypot y rate-limit en `public/js/script.js` (si aplica para landing static): [public/js/script.js](public/js/script.js)
- Evidencia de prompts IA usados para diseño y validación: [ia_consultas.txt](ia_consultas.txt)
- Documentación de integración Supabase: [SUPABASE_SETUP.md](SUPABASE_SETUP.md)

## Mapeo detallado (criterios comunes)

1) Componente Carrusel
- Evidencia: [src/components/Carousel.jsx](src/components/Carousel.jsx)
- Por qué: usa `useState` para `index`, botones Prev/Next que actualizan estado; no hay operaciones directas sobre el DOM.

2) Estructura semántica y accesibilidad
- Evidencia: [src/components/LandingReact.jsx](src/components/LandingReact.jsx)
- Por qué: uso de `header`, `main`, `section`, `nav`, `footer`; los formularios incluyen `label` con `htmlFor` y `id`.

3) Formularios controlados, validación y sanitización
- Registro: [src/components/RegistrationForm.jsx](src/components/RegistrationForm.jsx)
- Login: [src/components/LoginForm.jsx](src/components/LoginForm.jsx)
- Contacto: [src/components/ContactForm.jsx](src/components/ContactForm.jsx)
- Por qué: cada formulario mantiene estado local (`useState`), maneja `onChange`, valida campos (regex para email, longitudes) y usa `escapeHtml` para sanitizar entradas antes de enviar.

4) Separación de formularios en interfaz (Comunidad)
- Evidencia: [src/components/FormsMenu.jsx](src/components/FormsMenu.jsx)
- Por qué: implementa `role="tablist"` y `tabpanel` para separar visual y semánticamente los formularios.

5) Lógica de negocio y persistencia
- Evidencia: [src/context/AppContext.jsx](src/context/AppContext.jsx)
- Por qué: expone `addUser`, `loginUser`, `addContact` con intento de integración a Supabase mediante meta tags y fallback a `localStorage` para pruebas locales.

6) Seguridad y buenas prácticas
- Evidencia: `escapeHtml` en formularios (prevención XSS básica), `noValidate` en formularios para control JS, y `public/js/script.js` contiene honeypot/rate-limit para la versión estática.
- Nota: el hashing de contraseñas y la validación definitiva deben realizarse en el servidor; `AppContext` usa `localStorage` solo como fallback para pruebas locales.

7) Evidencia de uso de IA para diseño y validación
- Archivo con prompts: [ia_consultas.txt](ia_consultas.txt)

## Pendientes y recomendaciones
- Ajustar estilos CSS para que la sección "Comunidad" coincida exactamente con la captura (cards): editar `src/index.css` y/o crear clases de tarjeta.
- Probar E2E con Supabase: proporcionar `SUPABASE_URL` y `SUPABASE_ANON_KEY` o indicar si prefieres que los coloque en `.env`.

---
Documento generado automáticamente como evidencia del mapeo de rúbrica.
