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
- Los escenarios de almacenamiento bloqueado, cuota excedida y JSON corrupto pasaron en el smoke test de navegador real.

### Bloque 3 — Restauración sin duplicar intentos

La prueba de progresión recarga el curso después de dos intentos con resultados distintos y verifica que los contadores y el último resultado se restauran sin incrementar ni duplicar intentos. El smoke test del commit candidato pasó en los eventos push y pull_request.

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
   - En ambos eventos finalizaron correctamente los pasos de privacidad/resiliencia, navegador real, regresión Blockly, accesibilidad/responsive en Chromium/Firefox/WebKit y capturas de auditoría visual.

## Inventario preliminar de seguridad y privacidad

Se añadió [INVENTARIO-SEGURIDAD-PRIVACIDAD-FASE4.md](./INVENTARIO-SEGURIDAD-PRIVACIDAD-FASE4.md), con el alcance de la inspección estática, superficies de almacenamiento local, ausencia de telemetría propia observada y dependencia externa de Blockly servida desde unpkg. Es un inventario preliminar, no una auditoría de penetración ni una certificación.

El hallazgo prioritario es la dependencia externa de Blockly. Antes de un piloto se debe decidir entre alojar la biblioteca localmente o mantener el CDN con hashes SRI y una contingencia probada.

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

- **Técnico automatizado:** aprobado para el commit candidato `4614f32` en push y pull_request.
- **Actualización documental e inventario:** commit `3041223`, CI de push y pull_request en curso.
- **Revisión de accesibilidad en el contexto real de uso:** pendiente.
- **Revisión institucional, ética y de privacidad del piloto:** pendiente.
- **Aprobación pedagógica de retos, criterios y conclusiones:** pendiente.
- **Piloto:** no iniciado; no hay participantes ni datos reales de estudiantes.

La Fase 4 no se declara cerrada ni autoriza el piloto hasta completar las revisiones humanas e institucionales correspondientes.

## Próximos bloques propuestos

1. Resolver la dependencia externa de Blockly mediante decisión técnica y pruebas de regresión.
2. Completar revisión manual de red, almacenamiento y limpieza de datos en dispositivo de prueba.
3. Validar accesibilidad con personas y dispositivos del contexto objetivo, con autorización y sin recopilar datos personales innecesarios.
