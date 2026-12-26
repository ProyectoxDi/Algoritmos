# Auditoría del tema visual día/noche

## Resultado de la inspección

En la rama `feat/fase-1-motor-seguro`, la interfaz tiene **tema oscuro fijo**. No se encontró un modo día/noche seleccionable ni un control para alternarlo.

Evidencia revisada:
- `style.css`: las variables raíz usan fondos oscuros (`#0f172a`, `#1e293b`, `#0b1120`) y texto claro (`#f8fafc`).
- El resto de la hoja aplica fondos y colores oscuros de forma directa en varios componentes; no existe una segunda paleta clara.
- El comentario de la actualización visual indica expresamente que se mantiene el tema oscuro.
- `curso.html`: no hay botón, selector ni control de tema.
- No se encontraron selectores `[data-theme]`, clases de tema claro/oscuro, `prefers-color-scheme` ni lógica de alternancia en el documento inspeccionado.

## Conclusión

Actualmente la web **no tiene modo día y noche**; solo presenta el modo oscuro. Esto es una constatación del código, no una prueba visual en todos los navegadores.

## Recomendación para una implementación posterior

Implementar el cambio como una capa de presentación independiente:
1. Centralizar colores de interfaz en variables CSS semánticas para ambos temas.
2. Añadir un control accesible con etiqueta y estado anunciable (`aria-pressed`).
3. Respetar `prefers-color-scheme` como valor inicial y permitir una preferencia explícita del usuario.
4. Persistir solo la preferencia visual; no tocar datos del reto, workspace ni estado del motor.
5. Revisar contraste y foco visible en ambos temas.
6. Verificar Blockly (fondo del workspace, toolbox, flyout, menús, campos, scrollbars y diálogos) en Chromium y al menos otro navegador.

No se modificó el tema de producción en esta entrega: la solicitud fue auditar su existencia. La implementación debe tratarse como un bloque separado y probarse sin alterar la superficie de seguridad del motor.
