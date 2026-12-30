# Fase 4 — Preparación de piloto controlado y gobernanza de evidencia

## Propósito

Preparar NEUROBOT para una evaluación controlada sin activar telemetría, cuentas, analítica centralizada ni recopilación de datos de estudiantes. Esta fase establece barreras técnicas y criterios previos; no sustituye la autorización institucional, el consentimiento ni una evaluación ética cuando corresponda.

## Bloques implementados y en verificación

### Bloque 1 — Resiliencia del modelo local

La normalización del progreso limita contadores, filtra claves desconocidas y propiedades adicionales, y conserva la compatibilidad con el esquema anterior sin inventar intentos históricos.

### Bloque 2 — Persistencia degradada y recuperación en navegador

- La lectura de almacenamiento bloqueada no impide iniciar el curso.
- Un JSON corrupto se descarta de forma segura y se informa al usuario; el siguiente guardado válido lo reemplaza.
- Si el navegador rechaza el guardado (por permisos o cuota), el reto sigue ejecutándose y el indicador informa que el progreso solo dura la sesión actual.
- Se añadieron pruebas de navegador para almacenamiento bloqueado, cuota excedida y JSON corrupto. La aprobación queda sujeta a CI completo de push y pull_request.

### Bloque 3 — Restauración sin duplicar intentos

La prueba de progresión recarga el curso después de dos intentos con resultados distintos y verifica que los contadores y el último resultado se restauran sin incrementar ni duplicar intentos. La validación sigue pendiente de CI completo en ambos eventos.

## Alcance del primer bloque

1. **Resiliencia del progreso local**
   - Normalizar datos ausentes, malformados, de versión anterior o con forma inesperada.
   - Limitar contadores y filtrar claves que no pertenezcan al temario conocido.
   - Ignorar propiedades adicionales y resultados no reconocidos.
   - Mantener el progreso local como una ayuda de interfaz, nunca como control de seguridad ni evidencia institucional.

2. **Minimización y superficie de datos**
   - El módulo de progreso no realiza solicitudes de red ni utiliza APIs de telemetría.
   - El registro se limita a versión, claves de retos completados y contadores/resultados por reto.
   - No se almacenan XML, código generado, salidas, nombres, correos ni identificadores personales.
   - La prueba automatizada comprueba el contrato del módulo y la forma de persistencia; no reemplaza una auditoría integral de red o privacidad.

3. **CI de la fase**
   - Añadir la prueba de resiliencia y minimización al workflow.
   - Ejecutarla tanto en push de la rama Fase 4 como en PR dirigida a la rama Fase 3.
   - Mantener las suites anteriores de motor, currículo, Blockly, feedback, accesibilidad y capturas.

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

## Doble verificación requerida

Cada bloque de esta fase debe tener:

1. Una prueba directa de su contrato o comportamiento.
2. Una segunda comprobación independiente en CI o navegador real, cuando corresponda.
3. Revisión del diff y del estado de la rama/PR.
4. Registro explícito de límites y resultados no verificados.

## Estado

Los bloques 1, 2 y 3 están implementados en la rama de trabajo. Las pruebas unitarias de resiliencia/minimización ya forman parte del workflow; las nuevas pruebas de persistencia real están pendientes de doble verificación en CI. No se ha iniciado un piloto, no se han incorporado participantes y no se ha recopilado información de estudiantes.

## Próximos bloques propuestos

1. Ampliar la continuidad de progreso con navegación entre temas y escenarios de migración de versiones.
2. Lista de verificación operativa, accesibilidad y manejo de incidencias para sesiones piloto, pendiente de revisión institucional.
3. Revisión de seguridad y privacidad antes de cualquier decisión de instrumentación centralizada.
