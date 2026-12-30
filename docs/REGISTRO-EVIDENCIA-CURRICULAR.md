# Registro de evidencia curricular — Fase 2

## Propósito y reglas de aceptación

Este registro separa evidencia técnica de aprobación pedagógica. Una ejecución correcta en el Worker y un validador satisfecho demuestran compatibilidad técnica con el reto, pero no prueban por sí solos que una estrategia sea curricularmente obligatoria.

Estados permitidos:

- `technically-verified`: XML/workspace identificado, JavaScript generado y ejecución reproducible con salida y validador aprobados.
- `pending-human-review`: evidencia técnica disponible, pero falta revisión y decisión pedagógica explícita.
- `human-approved`: revisión pedagógica documentada por una persona autorizada, con alcance y fecha. No se asigna automáticamente mediante CI.

Una estrategia alternativa válida debe permanecer aceptada cuando el objetivo curricular no exige un bloque concreto. Para declarar un bloque obligatorio se necesita una prueba positiva y una negativa reproducible, además de aprobación humana. La prueba negativa debe demostrar que la solución que omite o sustituye el bloque incumple un requisito explícito, no simplemente que produce XML distinto.

## Estado inicial y procedencia

Los workspaces de T16-N4 y T16-N8 que genera `tests/reference-workspace-review.html` son propuestas construidas por código. No son XML originales entregados por docentes ni fixtures curriculares aprobados. El harness permite importar XML, ejecutar el JavaScript en el Worker y aplicar el validador del reto. La exportación habilitada indica aprobación técnica, no aprobación pedagógica.

| Reto | Evidencia técnica disponible | Evidencia negativa curricular | Estado |
|---|---|---|---|
| T16-N4 | Propuesta Blockly ejecutable en el harness; salida objetivo `[5,5,5,5]` | No hay XML original ni evidencia docente. La prueba automatizada de validador comprueba rechazo de longitud/valor incorrectos | `pending-human-review` |
| T16-N8 | Propuesta Blockly ejecutable en el harness; salida objetivo `[3,2,1]` | No hay XML original ni evidencia docente. La prueba automatizada comprueba rechazo de salida incorrecta o mutación de la lista original | `pending-human-review` |

## Pruebas automatizadas incorporadas

`tests/curricular-validator-evidence.cjs` comprueba directamente los validadores de `temario_6.js`:

- Casos positivos para los resultados objetivo de T16-N4 y T16-N8.
- Casos negativos para longitud/valor incorrectos, ausencia de salida, inversión incorrecta, mutación de la lista original y forma de salida incorrecta.
- Comprueba que el validador acepta los resultados equivalentes sin exigir inspección de un bloque Blockly concreto.

Estas pruebas son pruebas unitarias de la función validadora. No ejecutan XML en Blockly ni código en el Worker, no demuestran por sí solas que una alternativa construida funcione de extremo a extremo y no son evidencia negativa curricular para imponer un bloque. Se ejecutan en CI mediante `node tests/curricular-validator-evidence.cjs`.

## Ficha obligatoria por cada evidencia nueva

Copiar esta ficha por reto y completar solo con artefactos observados:

- **Reto / versión curricular:**
- **Objetivo pedagógico literal:**
- **Origen del workspace:** XML original / workspace manual / propuesta generada.
- **Procedencia y responsable del XML:**
- **Identificador y SHA-256 del XML:**
- **Tipos Blockly utilizados:**
- **JavaScript generado:**
- **Entorno de ejecución:** navegador, versión, sistema/dispositivo.
- **Resultado del Worker:** estado, duración, pasos y salidas.
- **Resultado del validador:**
- **Caso positivo reproducible:**
- **Caso negativo reproducible:**
- **Alternativas válidas examinadas:**
- **Justificación curricular de aceptación/rechazo:**
- **Revisor/a y fecha de decisión:**
- **Estado:** `technically-verified` / `pending-human-review` / `human-approved`.

## Siguiente trabajo

1. Recibir XML auténticos o soluciones construidas y revisadas por docentes para T16-N4 y T16-N8.
2. Guardar cada XML y su salida generada como artefacto versionado, con hash y procedencia.
3. Añadir pruebas Blockly/Worker end-to-end para cada alternativa válida una vez exista un XML reproducible.
4. Solicitar decisión pedagógica humana antes de cambiar cualquier clasificación a `mandatory`.
5. Extender el proceso al resto de los 32 candidatos sin inferir aprobaciones por similitud.

## Límite de alcance

No se declara validación curricular de los 32 candidatos. Tampoco se considera que una salida correcta baste para probar comprensión, aprendizaje o calidad pedagógica. El CI automatiza repetibilidad técnica; la decisión curricular sigue siendo humana. La matriz permanece en 31 recomendaciones, 1 alternativa, 0 obligatorios y enforcement desactivado.
