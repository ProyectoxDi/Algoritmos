# Inventario preliminar de seguridad y privacidad — NEUROBOT

## Alcance y método

Revisión estática de la rama `feat/fase-4-piloto-controlado`, inicialmente sobre `index.html`, `curso.html`, hojas CSS, `temario_1.js` a `temario_10.js`, módulos `js/` y workflow de CI. Se buscaron referencias a almacenamiento local, solicitudes de red, APIs de telemetría y recursos externos.

Este documento es un inventario técnico preliminar, no una auditoría de penetración, análisis legal, evaluación de impacto de privacidad ni certificación de ausencia de vulnerabilidades. Las actualizaciones posteriores de código deben revisarse de nuevo antes de un piloto.

## Hallazgos observados

### 1. Persistencia en el navegador

- `curso.html` conserva el progreso del curso en `localStorage`.
- `js/theme.js` conserva la preferencia de tema en `localStorage`.
- El progreso implementado registra versión, claves de retos completados y contadores/resultados por reto.
- La normalización filtra claves desconocidas, limita contadores y descarta propiedades adicionales.
- El módulo de progreso no accede a red ni a cookies según la inspección estática y la suite automatizada existente.

**Riesgo residual:** los datos de `localStorage` permanecen en el perfil del navegador hasta que el usuario o el navegador los eliminen. No se debe usar un dispositivo compartido para almacenar progreso sensible. No hay sincronización ni recuperación centralizada.

### 2. Dependencia externa de Blockly

`curso.html` carga cuatro recursos JavaScript de Blockly 13.5.1: núcleo, bloques, generador JavaScript y mensajes en español. El origen primario es `https://unpkg.com`; las etiquetas incorporan un intento de contingencia hacia `https://cdn.jsdelivr.net/npm` cuando falla la carga primaria.

- El código de fallback detectado intenta cambiar el origen de cada uno de los cuatro recursos de forma independiente.
- No se han añadido atributos `integrity` ni `crossorigin` a esos scripts.
- La carga desde CDN crea dependencia de disponibilidad y confianza en proveedores externos.
- El fallback no elimina la exposición de metadatos ordinarios de solicitud (por ejemplo, IP y agente de usuario) a los proveedores que reciben las solicitudes.
- El historial de CI registró una ejecución antigua que no pudo cargar el recurso desde unpkg y terminó con `Blockly is not defined` (run #404). Esto se registra como incidente observado de disponibilidad, no como fallo persistente demostrado.
- Se añadió un test Playwright que bloquea unpkg y espera los cuatro recursos de jsDelivr y la inicialización de Blockly. En el commit `b54cbd9e6e893a1e35f90fa7f00499d62f37cd7a`, los runs [push #442](https://github.com/ProyectoxDi/Algoritmos/actions/runs/52832367979) y [pull_request #443](https://github.com/ProyectoxDi/Algoritmos/actions/runs/52832378514) estaban queued en la última consulta. Por tanto, la contingencia todavía no se considera verificada.

**Mitigación preferida:** alojar dentro del repositorio la distribución oficial exacta de Blockly 13.5.1, con licencia y procedencia verificables, y ejecutar regresión completa. La documentación oficial de Blockly recomienda obtener el paquete mediante npm para proyectos mantenidos; los bundles comprimidos publicados forman parte de la distribución del paquete. Referencias: [guía oficial para obtener el código](https://docs.blockly.com/guides/get-started/get-the-code/) y [guía oficial de compilación/distribución](https://docs.blockly.com/guides/contribute/core/building_and_compilation/building/). No se ha copiado ni reconstruido ningún bundle en el repositorio todavía.

Si se mantiene CDN, debe evaluarse fijación de versión, hashes SRI calculados sobre los bytes exactos, compatibilidad del fallback con SRI y política de CSP. No declarar mitigado el riesgo solo por tener dos CDN.

### 3. Red y telemetría

En los archivos revisados no se encontraron llamadas propias a `fetch`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `EventSource`, ni referencias a Google Analytics/gtag. Los módulos de temario y las hojas CSS revisadas no mostraron URLs externas ni importaciones remotas.

Esta conclusión está limitada a la inspección estática de los archivos enumerados; no demuestra que el navegador no realice ninguna solicitud de red. La carga de Blockly desde CDN es una solicitud externa confirmada y la revisión manual de Network sigue pendiente.

### 4. Worker y ejecución de retos

El proyecto mantiene un Worker dedicado para ejecutar retos. La revisión de este inventario no sustituye la auditoría de aislamiento del Worker, límites de ejecución, memoria, cancelación y mensajes. Esos contratos siguen cubiertos por suites automatizadas, pero no equivalen a una certificación de seguridad.

## Evidencia automatizada relacionada

El commit candidato `4614f32` pasó el workflow completo en ambos eventos:

- [Push #426](https://github.com/ProyectoxDi/Algoritmos/actions/runs/52773690837)
- [Pull request #427](https://github.com/ProyectoxDi/Algoritmos/actions/runs/52773697675)

Incluyó pruebas de privacidad/resiliencia, navegador real, regresión Blockly, accesibilidad/responsive en Chromium, Firefox y WebKit y capturas visuales.

Para el commit más reciente `b54cbd9e6e893a1e35f90fa7f00499d62f37cd7a`, los runs [push #442](https://github.com/ProyectoxDi/Algoritmos/actions/runs/52832367979) y [pull_request #443](https://github.com/ProyectoxDi/Algoritmos/actions/runs/52832378514) estaban queued en la última consulta. No se extrapola el resultado del commit anterior al actual.

## Acciones pendientes antes de un piloto

- [ ] Obtener y evaluar la distribución oficial local de Blockly 13.5.1 con licencia/procedencia.
- [ ] Confirmar el CI de fallback en ambos eventos, o sustituirlo por una estrategia local verificada.
- [ ] Revisar en navegador la pestaña Network para confirmar destinos, solicitudes y ausencia de endpoints inesperados.
- [ ] Revisar manualmente almacenamiento y limpieza de datos en un dispositivo compartido de prueba.
- [ ] Verificar la política institucional de retención y eliminación de datos locales.
- [ ] Revisar la versión final y el diff con una segunda persona responsable.
- [ ] Obtener aprobación institucional, pedagógica y de privacidad aplicable.
- [ ] Validar accesibilidad con usuarios y dispositivos del contexto objetivo.

## Decisión

**No autoriza el piloto.** El estado técnico automatizado es favorable para commits anteriores, pero la contingencia CDN del commit actual sigue sin resultado de CI y la dependencia externa de Blockly no está resuelta. Las revisiones humanas e institucionales siguen pendientes. No se han incorporado participantes ni datos reales de estudiantes.
