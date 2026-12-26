# Auditoría e implementación del tema visual día/noche

## Hallazgo inicial

La inspección de la rama encontró una interfaz de tema oscuro fijo: no existía selector ni paleta clara en la portada, selección de temas o entorno Blockly.

## Implementación en la rama de trabajo

Se implementó una preferencia visual compartida en `feat/fase-1-motor-seguro`:

- `js/theme.js` administra los temas `light` y `dark`.
- En el primer ingreso respeta `prefers-color-scheme`; una elección manual prevalece y se guarda en `localStorage` bajo `neurobot-theme`.
- `applyInitialTheme()` establece el tema antes de cargar las hojas de estilo para evitar un destello del tema incorrecto.
- `index.html` muestra el control en la portada y la selección de temas.
- `curso.html` muestra el control en el entorno de programación.
- `style-index.css` y `style.css` contienen paletas semánticas para los dos temas.
- La capa visual ajusta fondos y menús principales de Blockly sin modificar bloques, código generado, ejecución, progreso ni estado curricular.

## Accesibilidad y seguridad

- El control tiene etiqueta accesible, estado `aria-pressed` y foco visible.
- La preferencia solo contiene el identificador del tema; no se persisten datos del estudiante ni del workspace.
- Los colores de categorías y bloques conservan sus colores pedagógicos.
- El motor seguro y sus límites no se modifican.

## Verificación pendiente

Se añadieron pruebas en `tests/theme-mode.html` y al smoke test Chromium para verificar preferencia del sistema, alternancia, persistencia e integración en la portada y el curso. La aceptación final depende de CI y de revisar contraste/legibilidad en dispositivos y navegadores adicionales.

La implementación está en la rama de trabajo; no se ha desplegado en `main` ni fusionado el PR.
