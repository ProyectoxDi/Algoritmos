# Protocolo de medición en hardware objetivo

## Objetivo

Recopilar evidencia reproducible del Worker seguro en equipos reales antes de modificar límites de tiempo, pasos o memoria. Este protocolo no sustituye pruebas de seguridad ni autoriza ampliar límites.

## Procedimiento

1. Abrir `tests/worker-performance.html` desde un servidor HTTP local o el despliegue de pruebas. No abrirlo como archivo `file://`, porque el navegador puede bloquear la carga del Worker.
2. Registrar fabricante/modelo, CPU, RAM instalada, sistema operativo y versión exacta del navegador. Registrar si el equipo está conectado a corriente o batería y si hay ahorro de energía activo.
3. Cerrar aplicaciones y pestañas no necesarias. No usar incógnito ni extensiones de bloqueo durante una ronda de referencia; documentar las excepciones.
4. Ejecutar el banco tres veces en cada dispositivo. Cada ejecución incluye 3 escenarios y 7 repeticiones por escenario (21 ejecuciones Worker).
5. Al terminar la ronda, usar **Descargar evidencia JSON** en el banco. El botón se habilita cuando hay un resultado (completo o fallido) y descarga el objeto `window.WORKER_PERFORMANCE_RESULT`. Si se necesita auditoría adicional, el objeto también queda disponible en la consola.
6. Mantener juntos el JSON descargado, la ficha del dispositivo y la fecha/hora. No editar el archivo original; si se anonimizan o transforman datos, conservar una copia derivada y documentar el cambio.
6. Repetir en condiciones de batería/ahorro de energía si ese escenario forma parte del uso real del alumnado.
7. No comparar equipos si cambian el navegador, versión, alimentación o condiciones de fondo sin anotar esas diferencias.

## Ficha de dispositivo

- Identificador no personal del equipo:
- Fabricante / modelo:
- CPU:
- RAM instalada:
- Sistema operativo y versión:
- Navegador y versión:
- Alimentación: corriente / batería:
- Ahorro de energía: activo / inactivo:
- Fecha y hora local:
- Operador/a:

## Criterios de análisis

- Informar mediana, p95, máximo, pasos y cualquier error por escenario.
- Con 7 muestras, el p95 empírico equivale al máximo según el método de rango más próximo; no interpretarlo como estimación robusta de cola.
- La API `performance.memory` es opcional y puede no existir. Cuando aparece, mide el heap JavaScript del navegador y no aísla el heap del Worker.
- No inferir memoria real del Worker a partir de la memoria del navegador.
- Repetir una medición anómala y conservar tanto la ronda original como la repetición.
- No modificar límites hasta contar con muestras en la clase de hardware objetivo y revisión de seguridad.

## Estado actual

`not-measured`. El CI de GitHub Actions se ejecuta en un runner alojado y no representa los dispositivos objetivo del alumnado. Para completar este bloque hacen falta equipos físicos y resultados JSON obtenidos con el procedimiento anterior.
