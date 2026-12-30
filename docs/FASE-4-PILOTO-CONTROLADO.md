# Fase 4 — Preparación de piloto controlado y gobernanza de evidencia

## Propósito

Preparar NEUROBOT para una evaluación controlada sin activar telemetría, cuentas, analítica centralizada ni recopilación de datos de estudiantes. Esta fase establece barreras técnicas y criterios previos; no sustituye la autorización institucional, el consentimiento ni una evaluación ética cuando corresponda.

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

## Doble verificación requerida

Cada bloque de esta fase debe tener:

1. Una prueba directa de su contrato o comportamiento.
2. Una segunda comprobación independiente en CI o navegador real, cuando corresponda.
3. Revisión del diff y del estado de la rama/PR.
4. Registro explícito de límites y resultados no verificados.

## Estado

Primer bloque de preparación técnica en desarrollo. La prueba automatizada cubre resiliencia de la normalización local y minimización de datos del módulo de progreso. No se ha iniciado un piloto, no se han incorporado participantes y no se ha recopilado información de estudiantes.

## Próximos bloques propuestos

1. Pruebas de persistencia real con almacenamiento bloqueado, corrupto y cuota excedida en navegador.
2. Pruebas de restauración y continuidad de progreso sin duplicar intentos.
3. Lista de verificación operativa y de accesibilidad para sesiones piloto, pendiente de revisión institucional.
4. Revisión de seguridad y privacidad antes de cualquier decisión de instrumentación centralizada.
