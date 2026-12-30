# Inventario preliminar de seguridad y privacidad — NEUROBOT

## Alcance y método

Revisión estática de la rama `feat/fase-4-piloto-controlado`, commit base de revisión `cdb2dba`, sobre `index.html`, `curso.html`, hojas CSS, `temario_1.js` a `temario_10.js`, módulos `js/` y workflow de CI. Se buscaron referencias a almacenamiento local, solicitudes de red, APIs de telemetría y recursos externos.

Este documento es un inventario técnico preliminar, no una auditoría de penetración, análisis legal, evaluación de impacto de privacidad ni certificación de ausencia de vulnerabilidades.

## Hallazgos observados

### 1. Persistencia en el navegador

- `curso.html` conserva el progreso del curso en `localStorage`.
- `js/theme.js` conserva la preferencia de tema en `localStorage`.
- El progreso implementado registra versión, claves de retos completados y contadores/resultados por reto.
- La normalización filtra claves desconocidas, limita contadores y descarta propiedades adicionales.
- El módulo de progreso no accede a red ni a cookies según la inspección estática y la suite automatizada existente.

**Riesgo residual:** los datos de `localStorage` permanecen en el perfil del navegador hasta que el usuario o el navegador los eliminen. No se debe usar un dispositivo compartido para almacenar progreso sensible. No hay sincronización ni recuperación centralizada.

### 2. Dependencia externa de Blockly

`curso.html` carga cuatro recursos JavaScript de Blockly 13.5.1 desde `https://unpkg.com`: núcleo, bloques, generador JavaScript y mensajes en español.

- La inspección de las etiquetas no encontró atributos `integrity` ni `crossorigin` en esos scripts.
- La carga externa crea una dependencia de disponibilidad y de confianza en el proveedor/CDN.
- El historial de CI registró una ejecución antigua que no pudo cargar el recurso desde unpkg y terminó con `Blockly is not defined` (run #404). Una ejecución posterior de la rama integrada pasó el conjunto completo, por lo que el incidente se registra como fallo observado de disponibilidad, no como fallo persistente del producto.
- La carga del CDN puede exponer al proveedor los metadatos ordinarios de la solicitud web, como dirección IP y agente de usuario. No se observó código de analítica propio en los archivos revisados.

**Mitigación recomendada antes de un piloto:** alojar una copia versionada y revisada de Blockly dentro del proyecto o, si se mantiene el CDN, fijar y verificar hashes SRI y definir una estrategia de contingencia. No cambiar el origen de Blockly sin una prueba de regresión completa.

### 3. Red y telemetría

En los archivos revisados no se encontraron llamadas a `fetch`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `EventSource`, ni referencias a Google Analytics/gtag. Los módulos de temario y las hojas CSS revisadas no mostraron URLs externas ni importaciones remotas.

Esta conclusión está limitada a la inspección estática de los archivos enumerados; no demuestra que el navegador no realice ninguna solicitud de red. La carga de Blockly desde unpkg es una solicitud externa confirmada.

### 4. Worker y ejecución de retos

El proyecto mantiene un Worker dedicado para ejecutar retos. La revisión de este inventario no sustituye la auditoría de aislamiento del Worker, límites de ejecución, memoria, cancelación y mensajes. Esos contratos siguen cubiertos por las suites de seguridad y regresión ya integradas en CI.

## Evidencia automatizada relacionada

El commit candidato `4614f32` pasó el workflow completo en ambos eventos:

- [Push #426](https://github.com/ProyectoxDi/Algoritmos/actions/runs/52773690837)
- [Pull request #427](https://github.com/ProyectoxDi/Algoritmos/actions/runs/52773697675)

Incluyó pruebas de privacidad/resiliencia, navegador real, regresión Blockly, accesibilidad/responsive en Chromium, Firefox y WebKit y capturas visuales. El commit posterior que actualizó el estado documental tiene nuevas ejecuciones #428 y #429; su resultado debe confirmarse antes de considerar validada esa revisión documental.

## Acciones pendientes antes de un piloto

- [ ] Decidir y ejecutar la mitigación de la dependencia externa de Blockly.
- [ ] Revisar en navegador la pestaña Network para confirmar destinos, solicitudes y ausencia de endpoints inesperados.
- [ ] Revisar manualmente almacenamiento y limpieza de datos en un dispositivo compartido de prueba.
- [ ] Verificar la política institucional de retención y eliminación de datos locales.
- [ ] Revisar la versión final y el diff con una segunda persona responsable.
- [ ] Obtener aprobación institucional, pedagógica y de privacidad aplicable.
- [ ] Validar accesibilidad con usuarios y dispositivos del contexto objetivo.

## Decisión

**No autoriza el piloto.** El estado técnico automatizado es favorable para el commit probado, pero queda una dependencia externa de Blockly que debe resolverse o aceptarse formalmente con mitigaciones. Las revisiones humanas e institucionales siguen pendientes. No se han incorporado participantes ni datos reales de estudiantes.
