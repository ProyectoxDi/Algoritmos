# Fase 4 — Preparación de piloto controlado y gobernanza de evidencia

## Propósito

Preparar NEUROBOT para una evaluación controlada sin activar telemetría, cuentas, analítica centralizada ni recopilación de datos de estudiantes. Esta fase establece barreras técnicas y criterios previos; no sustituye la autorización institucional, el consentimiento ni una evaluación ética cuando corresponda.

## Bloques implementados y verificados por CI

### Bloque 1 — Resiliencia del modelo local

La normalización del progreso limita contadores, filtra claves desconocidas y propiedades adicionales, y conserva la compatibilidad con el esquema anterior sin inventar intentos históricos. La suite de privacidad y resiliencia pasó en el workflow del commit candidato.

### Bloque 2 — Persistencia degradada y recuperación en navegador

- La lectura de almacenamiento bloqueada no impide iniciar el curso.
- Un JSON corrupto se descarta de forma segura y se informa al usuario; el siguiente guardado válido lo reemplaza.
- Si el navegador rechaza el guardado (por permisos o cuota), el reto sigue ejecutándose y el indicador informa que el progreso solo dura la sesión actual.
- Los escenarios de almacenamiento bloqueado, cuota excedida y JSON corrupto pasaron en el smoke test de navegador real del commit previamente validado.

### Bloque 3 — Restauración sin duplicar intentos

La prueba de progresión recarga el curso después de dos intentos con resultados distintos y verifica que los contadores y el último resultado se restauran sin incrementar ni duplicar intentos. La validación automatizada de este bloque pasó en los eventos push y pull_request del commit candidato correspondiente.

### Bloque 4 — Contingencia de carga de Blockly

Se añadió una ruta de contingencia para los cuatro recursos de Blockly 13.5.1: núcleo, bloques, generador JavaScript y mensajes en español. Si falla la solicitud a unpkg, las etiquetas intentan cargar el recurso equivalente desde jsDelivr.

Se incorporó una prueba de navegador que bloquea intencionalmente unpkg y comprueba que se solicitan los cuatro recursos alternativos, que Blockly y el generador quedan disponibles y que el workspace se inicializa. La corrección más reciente del test ajustó la firma de `waitForFunction` para que el timeout se aplique como opción y no como argumento de evaluación.

**Estado de verificación de esta contingencia:** pendiente. Los workflows push #442 y pull_request #443 del commit `b54cbd9e6e893a1e35f90fa7f00499d62f37cd7a` seguían en estado `queued` en la última consulta. No se declara aprobado hasta que ambos finalicen correctamente.

Esta contingencia mejora la disponibilidad, pero **no equivale a alojamiento local**: ambos proveedores siguen siendo externos, y no se han incorporado hashes SRI. La prueba automatizada debe completar antes de actualizar su estado.

## Alcance técnico verificado

1. **Resiliencia del progreso local**
   - Normalizar datos ausentes, malformados, de versión anterior o con forma inesperada.
   - Limitar contadores y filtrar claves que no pertenezcan al temario conocido.
   - Ignorar propiedades adicionales y resultados no reconocidos.
   - Mantener el progreso local como una ayuda de interfaz, nunca como control de seguridad ni evidencia institucional.

2. **Minimización y superficie de datos**
   - El módulo de progreso no realiza solicitudes de red ni utiliza APIs de telemetría.
   - El registro se limita a versión, claves de retos completados y contadores/resultados por reto.
   - No se almacenan XML, código generado, salidas, nombres, correos ni identificadores personales en el modelo de progreso.
   - La prueba automatizada comprueba el contrato del módulo y la forma de persistencia; no reemplaza una auditoría integral de red o privacidad.

3. **CI de la fase**
   - La suite de resiliencia/minimización, smoke test, regresión Blockly, accesibilidad/responsive y capturas visuales están integradas en el workflow.
   - El commit candidato `4614f32b8d7cb05067f1133f17579b498863f45f` pasó en ambos eventos: [push #426](https://github.com/ProyectoxDi/Algoritmos/actions/runs/52773690837) y [pull_request #427](https://github.com/ProyectoxDi/Algoritmos/actions/runs/52773697675).
   - Para el commit más reciente `b54cbd9e6e893a1e35f90fa7f00499d62f37cd7a`, los runs [push #442](https://github.com/ProyectoxDi/Algoritmos/actions/runs/52832367979) y [pull_request #443](https://github.com/ProyectoxDi/Algoritmos/actions/runs/52832378514) estaban en cola al actualizar este documento. No se extrapola el resultado de un commit anterior al actual.

## Inventario preliminar de seguridad y privacidad

Se añadió [INVENTARIO-SEGURIDAD-PRIVACIDAD-FASE4.md](./INVENTARIO-SEGURIDAD-PRIVACIDAD-FASE4.md), con el alcance de la inspección estática, superficies de almacenamiento local, ausencia de telemetría propia observada y dependencia externa de Blockly. Es un inventario preliminar, no una auditoría de penetración ni una certificación.

El fallback unpkg → jsDelivr reduce el riesgo de indisponibilidad de un único CDN, pero mantiene dependencia y exposición de metadatos de solicitud a proveedores externos. La opción preferente para reducir esa dependencia es alojar localmente la distribución oficial exacta de Blockly 13.5.1, con licencia y procedencia verificables, seguida de regresión completa. No se ha copiado ni reconstruido ningún bundle de terceros en el repositorio.

## Condiciones para un piloto con estudiantes

Antes de cualquier prueba con participantes se requiere:

- Aprobación institucional y responsable identificado.
- Objetivo de evaluación, hipótesis y protocolo definidos por el equipo pedagógico.
- Información clara a participantes y, cuando corresponda, autorización de tutores.
- Definición de edad, inclusión/exclusión, accesibilidad y soporte durante la sesión.
- Plan de minimización, retención, eliminación y acceso a los datos.
- Separación entre datos de investigación y progreso operativo del curso.
- Criterios para detener la sesión ante fallos, incomodidad o incidentes.
- Revisión humana de los retos, mensajes de retroalimentación y soluciones alternativas.

## Prohibiciones de alcance

Hasta que exista aprobación expresa y diseño específico:

- No enviar progreso a servidores ni activar analítica remota.
- No recopilar datos personales, identificadores de dispositivo o historial de código.
- No convertir intentos o resultados en calificaciones, rankings o perfiles.
- No afirmar que una ejecución aprobada demuestra dominio, comprensión o transferencia.
- No utilizar datos de estudiantes reales en fixtures, capturas ni CI.

## Checklist operativo

El checklist de preparación, operación, pausa y cierre está en [CHECKLIST-PILOTO-CONTROLADO.md](./CHECKLIST-PILOTO-CONTROLADO.md). Es un documento preparatorio: no autoriza el piloto y mantiene pendientes las aprobaciones institucionales, pedagógicas y de privacidad.

## Doble verificación y límites

Cada bloque debe tener una prueba directa, una segunda comprobación independiente en CI o navegador real, revisión del diff y registro de límites.

El CI acredita los escenarios automatizados en el entorno hospedado y las versiones de navegador instaladas por el workflow. No acredita funcionamiento en todos los dispositivos reales, cumplimiento legal, accesibilidad contextual ni ausencia absoluta de fugas de datos. Las pruebas de almacenamiento bloqueado/cuota/corrupción simulan esos escenarios mediante instrumentación del navegador.

## Estado

- **Resiliencia, persistencia y regresión:** verificados en commits anteriores de la rama mediante CI; no se atribuyen automáticamente al commit actual.
- **Fallback de Blockly:** implementado; validación de `b54cbd9` pendiente porque push #442 y pull_request #443 estaban queued.
- **Alojamiento local de Blockly:** pendiente; jsDelivr sigue siendo un CDN externo y no se ha integrado un paquete local.
- **Revisión de accesibilidad en el contexto real de uso:** pendiente.
- **Revisión institucional, ética y de privacidad del piloto:** pendiente.
- **Aprobación pedagógica de retos, criterios y conclusiones:** pendiente.
- **Piloto:** no iniciado; no hay participantes ni datos reales de estudiantes.

La Fase 4 no se declara cerrada ni autoriza el piloto hasta completar las revisiones humanas e institucionales correspondientes.

## Próximos bloques propuestos

1. Obtener la distribución oficial de Blockly 13.5.1 desde el paquete npm o release oficial y evaluar su integración local, conservando licencia y hashes de procedencia.
2. Si el alojamiento local no resulta viable, evaluar formalmente CDN + SRI + contingencia y documentar el riesgo residual.
3. Completar revisión manual de red, almacenamiento y limpieza de datos en dispositivo de prueba.
4. Validar accesibilidad con personas y dispositivos del contexto objetivo, con autorización y sin recopilar datos personales innecesarios.
