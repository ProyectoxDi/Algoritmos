# Protocolo de recepción de XML curriculares auténticos

## Propósito

Establecer una cadena de procedencia verificable para los XML de T16-N4 y T16-N8 antes de importarlos, ejecutarlos o utilizarlos para modificar validadores. Una propuesta generada por el repositorio nunca se reclasifica como original.

## Requisitos de recepción

Por cada archivo recibido, registrar:

- Identificador del reto y versión del temario.
- Nombre original del archivo y fecha de recepción.
- Persona/rol que lo entrega y fuente institucional o docente (sin incluir datos personales innecesarios).
- Confirmación de que representa una solución auténtica usada o revisada en el contexto curricular.
- SHA-256 calculado sobre los bytes originales.
- Autorización para almacenar y usar el artefacto en pruebas.
- Si fue modificado, normalizado o reexportado después de recibirlo.

No sobrescribir el archivo original. Las transformaciones deben guardarse como artefactos derivados y enlazarse con el hash de su origen.

## Flujo de incorporación

1. Recibir el XML original como adjunto o por un canal autorizado.
2. Registrar procedencia y autorización antes de incorporarlo al repositorio.
3. Calcular SHA-256 sin reformatear el archivo.
4. Revisar que sea XML bien formado y que el workspace pueda importarse con la versión Blockly del proyecto.
5. Inspeccionar tipos de bloques, mutaciones, campos, conexiones y variables; no eliminar nodos desconocidos silenciosamente.
6. Generar JavaScript con el generador del proyecto y ejecutar exclusivamente en el Worker seguro.
7. Guardar resultados, versión del navegador y commit del código usado.
8. Comparar la solución con el objetivo curricular literal y con alternativas plausibles.
9. Mantener el estado `pending-human-review` hasta decisión pedagógica documentada.

## Estructura sugerida

```text
tests/curricular-evidence/
  manifest.json
  originals/
    T16-N4-<sha256>.xml
    T16-N8-<sha256>.xml
  derived/
    README.md
  results/
    README.md
```

El manifiesto debe enlazar cada archivo por ruta relativa, hash, reto, versión, procedencia resumida y estado. No guardar nombres, correos, identificadores de estudiantes ni otros datos personales.

## Rechazo o cuarentena

No incorporar como evidencia auténtica un XML sin procedencia, con autorización dudosa, con datos personales, o que haya sido reconstruido desde capturas sin indicarlo. Mantenerlo fuera de los fixtures curriculares hasta resolver la duda.

## Estado actual

No se han recibido XML auténticos de T16-N4 ni T16-N8. Este protocolo prepara la recepción; no declara completada la auditoría ni inventa artefactos.
