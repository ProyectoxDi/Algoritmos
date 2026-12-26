# Estado de avance — Fase 1 NEUROBOT

**Rama:** feat/fase-1-motor-seguro  
**Última verificación:** commit 9d6ddb3422ecd24dacc142e5206fab3f96822b91  
**Estado de integración:** PR #1 abierto como borrador; main no se ha modificado.

## Resumen cuantificado

- **8 de 12 líneas de aceptación completadas**
- **1 de 12 en curso**
- **3 de 12 pendientes**

El porcentaje de completitud de esta lista de trabajo es 66,7 %. No equivale a declarar toda la Fase 1 lista para producción: hay validaciones humanas y de dispositivos pendientes.

## Completadas

1. **Motor aislado en Worker:** ejecución con JS-Interpreter y exposición limitada de funciones/datos al programa.
2. **Pruebas base de seguridad en Chromium:** 11/11 casos aprobados, incluidos límites, errores, cancelación y aislamiento de APIs del navegador.
3. **Integridad curricular estructural:** 300/300 retos inspeccionados; 948 comprobaciones aprobadas. Esto comprueba estructura y contrato de validadores, no una solución funcional Blockly para cada reto.
4. **Patrones representativos del Worker:** 14/14 ejecuciones aprobadas.
5. **Compatibilidad Blockly:** 8/8 tipos candidatos detectados y sus generadores comprobados.
6. **Primitiva de política de workspace:** 20/20 pruebas aprobadas. La política permanece desconectada del flujo de producción.
7. **Tema día/noche:** 10/10 pruebas de preferencia y alternancia aprobadas, incluyendo el curso y Blockly.
8. **Endurecimiento de validadores:** 17/17 pruebas dirigidas aprobadas; cuatro validadores exigen el bloque real nb_comentario y seis comparan el separador canónico exacto.

## En curso

9. **Workspaces de referencia T16-N4 y T16-N8:** ambas propuestas ejecutan en el Worker y satisfacen sus validadores. Siguen marcadas pending-human-review; no se han promovido a fixtures curriculares aprobados.

## Pendientes

10. **Calibración de límites:** medir tiempo y memoria en equipos de bajo rendimiento y ajustar los valores provisionales con evidencia.
11. **Compatibilidad y accesibilidad ampliadas:** revisar contraste, legibilidad y comportamiento en navegadores/dispositivos adicionales.
12. **Evidencia curricular de referencia:** revisar XML real, código generado y pruebas negativas para los retos candidatos (32 retos / 34 asociaciones) y ampliar gradualmente la cobertura funcional. No activar obligatoriedad por inferencia.

## Puerta de liberación

- No activar allowlists curriculares generales hasta contar con evidencia positiva, negativa y decisión pedagógica explícita por reto.
- No fusionar el PR ni modificar main sin autorización expresa.
- El éxito de CI no sustituye revisión pedagógica humana ni calibración de seguridad en equipos reales.
