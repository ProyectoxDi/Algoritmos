# Auditoría e implementación del tema visual día/noche

## Hallazgo inicial

La inspección de la rama encontró una interfaz de tema oscuro fijo: no existía selector ni paleta clara en la portada, selección de temas o entorno Blockly.

## Implementación en la rama de trabajo

Se implementó una preferencia visual compartida en `feat/fase-1-motor-seguro`:

- `js/theme.js` administra los temas `light` y `dark`.
- En el primer ingreso respeta `prefers-color-scheme`; una elección manual prevalece y se guarda en `localStorage` bajo `neurobot-theme`.
- `applyInitialTheme()` establece el tema antes de cargar las hojas de estilo para evitar un destello del tema incorrecto.
- `index.html` muestra el control en la portada y la selección de temas.
- `curso.html` muestra el control en el entorno de programación.
- `style-index.css` y `style.css` contienen paletas semánticas para los dos temas.
- La capa visual ajusta fondos y menús principales de Blockly sin modificar bloques, código generado, ejecución, progreso ni estado curricular.

## Accesibilidad y seguridad

- El control tiene etiqueta accesible, estado `aria-pressed` y foco visible.
- La preferencia solo contiene el identificador del tema; no se persisten datos del estudiante ni del workspace.
- Los colores de categorías y bloques conservan sus colores pedagógicos.
- El motor seguro y sus límites no se modifican.

## Verificación pendiente

Se añadieron pruebas en `tests/theme-mode.html` y al smoke test Chromium para verificar preferencia del sistema, alternancia, persistencia e integración en la portada y el curso. La aceptación final depende de CI y de revisar contraste/legibilidad en dispositivos y navegadores adicionales.

La implementación está en la rama de trabajo; no se ha desplegado en `main` ni fusionado el PR.


## Segunda revisión de identidad visual y contraste — diciembre de 2026

Se aplicaron ajustes en la portada y el entorno de programación:

- Se neutralizaron los fondos residuales y las sombras decorativas del modo claro, incluidos los selectores de tarjetas con mayor especificidad.
- Los títulos de categorías Blockly pasan a etiquetas textuales; los puntos de color conservan la identificación de cada familia de bloques.
- Se retiraron emojis de controles, estados, títulos de ayuda y rótulos de flyout. Los mensajes de bloqueo, ejecución y finalización ahora se expresan con texto.
- Las tarjetas de pistas usan superficies del tema y bordes neutros; el avatar de Neurobot conserva su inicial, sin resplandores.
- Se conservan los colores semánticos de Blockly y los estados de ejecución, porque codifican información del programa.

### Contraste calculado de los tokens principales

Los pares calculados para texto normal superan 4,5:1 en las dos paletas:

| Token | Oscuro | Claro |
|---|---:|---:|
| Texto principal | 15,00:1 | 16,56:1 |
| Texto secundario | 6,82:1 | 7,07:1 |
| Texto atenuado | 4,79:1 | 4,58:1 |
| Acento | 8,59:1 | 7,32:1 |
| Positivo | 10,10:1 | 6,90:1 |
| Negativo | 7,49:1 | 6,26:1 |
| Advertencia | 10,79:1 | 6,63:1 |

Estos cálculos cubren los tokens sobre sus superficies base; no sustituyen el análisis de cada combinación real de componente y estado.

### Nueva puerta automatizada

`tests/accessibility-compat.cjs` ahora ejecuta axe-core con la regla de contraste habilitada, en portada y curso, tanto en tema oscuro como claro, para Chromium, Firefox y WebKit y tres tamaños de pantalla. El SVG interno de Blockly permanece excluido y requiere auditoría independiente.

**Estado:** cambios incorporados en la rama. CI del commit actual aún en ejecución; no se declara aprobada la nueva puerta de contraste hasta que termine.


### Tercera revisión — contraste de controles y preservación del workspace

La ejecución del workflow 52361331167 terminó con el smoke test Chromium aprobado y la auditoría axe fallida. Las muestras señalaron contraste insuficiente en el selector de tema, el botón de retorno, la descarga PNG y las etiquetas de categorías. Se corrigieron las superficies y colores de esos controles con tokens explícitos para ambos temas; las categorías bloqueadas ya no reducen la opacidad de toda la etiqueta, por lo que el texto sigue siendo legible y los puntos de color permanecen distinguibles.

**Regla funcional del espacio de programación:** se conserva expresamente el fondo Blockly (.blocklyMainBackground), el patrón de cuadrícula/puntos (.blocklyGridPattern) y los colores semánticos de bloques y categorías. La corrección de contraste no sustituye el fondo por una superficie lisa ni modifica los bloques. El test de compatibilidad ahora comprueba que el patrón de cuadrícula existe y que Blockly mantiene un fondo renderizable.

**Estado:** correcciones preparadas en la rama; requieren una nueva ejecución completa de CI. La auditoría axe no se considera aprobada hasta que ese workflow finalice correctamente. El SVG interno de Blockly continúa pendiente de una auditoría especializada independiente.


### Cuarta revisión — estabilización de auditoría y verificación real de la cuadrícula

El run 52363379346 completó el smoke test, pero falló en la auditoría axe y en la nueva aserción de cuadrícula. El diagnóstico del log mostró que axe se ejecutaba inmediatamente después de cambiar de tema, mientras las transiciones CSS de color seguían activas; por eso medía colores interpolados entre temas y generaba resultados inconsistentes. La prueba ahora espera a que finalicen las transiciones antes de medir contraste.

La aserción de cuadrícula buscaba una clase CSS `.blocklyGridPattern` que no corresponde a la estructura SVG generada por la versión de Blockly del proyecto. Se reemplazó por la comprobación del elemento `pattern` real dentro de `svg defs` y de sus marcas internas. Se añadieron colores de cuadrícula específicos para tema oscuro y claro aplicados únicamente a los elementos del patrón; no se modifica la configuración de bloques, sus colores, el área de trabajo ni el ajuste a la cuadrícula.

**Estado:** corrección preparada; pendiente ejecutar CI de nuevo. No se considera aprobada la auditoría axe hasta que la nueva ejecución termine sin infracciones.


### Auditoría de identidad cromática Blockly — inventario conservado

Se revisó el registro de categorías Scratch y las definiciones de bloques personalizados en `curso.html`. La barra de categorías conserva ocho familias diferenciadas: Salida (`#0ea5e9`), Texto (`#8DB08D`), Cálculos (`#6366f1`), Memoria (`#ec4899`), Lógica (`#8D9EB0`), Bucles (`#22c55e`), Listas (`#a855f7`) y Notas (`#64748b`). Los bloques personalizados mantienen sus colores semánticos propios (incluidos salida/acción azul, memoria rosa, cálculo naranja y separador neutro); los bloques estándar Blockly mantienen la paleta nativa de la librería.

No se unificaron ni desaturaron esos colores: comunican familias y funciones del lenguaje visual, y son parte del aprendizaje por reconocimiento. La cuadrícula se conserva como mapa de puntos del workspace y se diferencia del fondo mediante una tinta neutra adaptada al tema. Esta revisión es de código/inventario; no equivale a una inspección visual manual del render ni a una validación de contraste de cada bloque SVG.


### Quinta revisión — recuperación efectiva de la cuadrícula y limpieza de iconografía

Se identificó la causa de la cuadrícula invisible: dos reglas CSS asignaban un color sólido a `.blocklyMainBackground`, reemplazando el `fill=url(...)` que Blockly genera para mostrar el patrón. Se retiraron ambas reglas y los selectores antiguos que no correspondían al patrón real. La tinta de los puntos ahora usa variables por tema con opacidad completa y tonos neutros perceptibles, manteniendo el patrón de Blockly y sin alterar los colores de los bloques.

La prueba de compatibilidad se amplía para verificar, en tema claro y oscuro, que el fondo principal conserve un `fill` de tipo URL, que existan marcas y que tengan pintura visible. Esta verificación se ejecuta en Chromium, Firefox y WebKit en los tres tamaños de pantalla habituales.

Se retiraron los prefijos decorativos de diana de las metas de los diez temarios. También se eliminó el pictograma de la etiqueta del bloque de nota en las instrucciones, dejando el nombre textual `Nota:` para que coincida con el bloque real. No se alteran las metas, resultados esperados, secuencias, requisitos ni ejemplos algorítmicos.

**Estado:** corrección de CSS y prueba incorporadas en esta revisión; pendiente la nueva ejecución CI. La aprobación anterior corresponde al commit previo y no valida estos cambios.

La configuración del lienzo se afinó además a `length: 1` (puntos, en lugar de pequeñas cruces) con separación de 20 px. El color de base se aplica al SVG de Blockly, dejando libre el `fill` del rectángulo principal para que muestre el patrón, tal como recomienda la documentación oficial de Blockly.


## Sexta pasada — corrección de la cascada SVG en WebKit
- Los logs del run 52558999715 mostraron que WebKit recibía los atributos SVG claros (#938879), pero `getComputedStyle` seguía devolviendo el color oscuro (#77777f), incluso tras forzar layout.
- Se retiraron las reglas CSS temáticas duplicadas con `!important` y el estilo inline forzado. El tema actualiza ahora los atributos de presentación SVG de las marcas del patrón; se conserva el fondo Blockly y el mapa de puntos.
- La prueba automatizada sigue exigiendo el color calculado en ambos temas y en Chromium, Firefox y WebKit. La corrección no se considera validada hasta que el CI termine.


## Séptima pasada — inspección de capturas reales y pulido menor

El workflow del commit `6a4414bfe0ce8ff3949c4a630dc5da556834038d` terminó correctamente y publicó el artefacto `neurobot-visual-audit`. Se generaron y revisaron manualmente doce capturas: portada y editor, en tema claro y oscuro, con viewports de 375×812, 768×1024 y 1365×900.

### Resultado de la inspección

- **Portada:** la composición de niveles se adapta a móvil, tableta y escritorio; los títulos, tarjetas y acciones mantienen jerarquía legible en ambos temas.
- **Editor de escritorio:** categorías, lienzo, controles y panel de resultados conservan su separación funcional.
- **Editor móvil:** la información del reto, la navegación de niveles, el área Blockly y los resultados se reorganizan verticalmente; no se observa pérdida de la cuadrícula.
- **Cuadrícula Blockly:** el mapa de puntos se aprecia en tema claro y oscuro. Se mantienen los colores semánticos de las familias y los bloques.
- **Temas:** la paleta clara y la oscura conservan contraste visual diferenciado sin alterar el lenguaje de bloques.

### Pulido aplicado a partir de la evidencia

La inspección encontró un candado emoji decorativo junto a las categorías que aún no están disponibles en el reto. Se sustituyó por la etiqueta textual compacta `Bloq.`, manteniendo el estado real `disabled`, el nombre accesible y el tooltip. No se cambió la disponibilidad curricular ni la lógica de desbloqueo.

### Alcance y límites

La inspección cubre las capturas de portada y del primer reto del Tema 1. No constituye una revisión de cada tema, reto, estado de ejecución, mensaje de error, finalización o panel expandido. Tampoco sustituye pruebas con usuarios ni validación pedagógica.

**Estado:** la primera inspección visual de las doce capturas queda documentada. El último ajuste tipográfico requiere que CI vuelva a ejecutar smoke, accesibilidad, responsive y generación de capturas antes de cerrar la fase visual. La rama sigue separada de `main`; no se ha fusionado la PR.


## Octava pasada — estados reales con Blockly poblado

Se incorpora `tests/visual-states.cjs` para ampliar la evidencia más allá del workspace vacío. El test construye un programa real con `nb_enviar` conectado a un bloque `text`, y recorre cinco estados de interfaz:

- Programa construido, con bloques conectados y cuadrícula visible.
- Ejecución correcta con salida `Hola Neurobot` y finalización del reto.
- Retroalimentación de resultado incorrecto.
- Panel de pistas.
- Código JavaScript generado desde los bloques.

La matriz cubre tema claro y oscuro, y viewports de 375×812, 768×1024 y 1365×900. Se esperan 30 capturas. El test verifica las conexiones, el patrón de puntos, el texto de salida, los estados de éxito/error y el código generado; no se limita a tomar imágenes.

El workflow publica estas capturas junto con las de portada/editor en el artefacto `neurobot-visual-audit`.

**Límites:** la ejecución correcta usa el Reto 1 del Tema 1 y un programa mínimo. No representa todavía la diversidad de retos, listas, bucles, condicionales ni programas extensos. La comprobación automática confirma contenido y estados del DOM; la revisión visual humana de las nuevas capturas sigue siendo necesaria.

**Estado:** test y workflow incorporados en la rama. Pendiente CI sobre el commit actualizado y revisión de las 30 capturas antes de aceptar este bloque.


## Novena pasada — revisión de la matriz visual poblada

**Evidencia CI:** commit `44caf6bc4bcc9b023b4be557e14523d9c1210267`; ejecución push `52648791270` y pull request `52648797023`, ambas completadas con `success`. El artefacto `neurobot-visual-audit` (ID `18197964573`) contiene 42 capturas: 12 de portada/editor y 30 de los cinco estados Blockly.

La matriz de estados contiene exactamente 30 archivos (programa, éxito, error, pistas y código; tema claro/oscuro; móvil/tableta/escritorio). La revisión de la hoja de contacto y de capturas representativas confirma la persistencia de la cuadrícula de puntos y los colores semánticos de los bloques, además de la reorganización vertical de controles en móvil. No se detectaron errores de página en el recorrido automatizado.

**Observación para UX:** el test navega a Pistas después de provocar deliberadamente un error; por eso la captura de Pistas conserva el mensaje rojo del intento anterior. La evidencia no permite concluir todavía si el producto debe conservar o limpiar ese estado al cambiar de pestaña. Se registra como comportamiento a decidir, no como fallo confirmado.

**Alcance:** la revisión manual fue de la matriz de contacto y capturas representativas; la automatización valida los cinco estados y sus aserciones. No se revisaron individualmente todos los retos ni se hizo prueba con estudiantes/dispositivos físicos. La matriz corresponde al Reto 1 y a un programa mínimo.

**Estado:** auditoría visual automatizada aprobada para este alcance. La fase visual no se declara globalmente cerrada hasta completar la cobertura de programas complejos y revisar los puntos UX pendientes. PR #1 continúa en borrador; `main` permanece intacta.


## Décima pasada — regresión de programas Blockly compuestos

Se añade `tests/blockly-workspace-regression.cjs`, que construye workspaces con bloques reales del curso, genera JavaScript mediante el generador Blockly y ejecuta el código en `runner.worker.js`. Los tres escenarios cubren:

1. Crear una lista de tres elementos y transformarla con `lists_reverse`; salida esperada `[3,2,1]`.
2. Inicializar memoria, ejecutar `controls_repeat_ext` y acumular mediante `nb_sumar_var`; salida esperada `8`.
3. Comparar un sensor con `logic_compare` dentro de `controls_if` y emitir el resultado; salida esperada `BAJA`.

El workflow incorpora esta regresión inmediatamente después del smoke test. La prueba exige estado Worker `completed`, salidas exactas, ausencia de errores de página y tipos Blockly presentes en el workspace. **Estado:** código y CI incorporados; pendiente que Actions ejecute y apruebe la nueva cabeza. No se considera cobertura cerrada hasta revisar ese resultado.


### Resultado de la décima pasada

La nueva regresión quedó aprobada en CI sobre `da5814a557816624517317ae61c74a7fd228c058`: push `52650981807` y pull request `52650987798`, ambos `completed/success`. Los tres workspaces reales generaron código y ejecutaron en el Worker aislado con las salidas esperadas: lista invertida `[3,2,1]`, acumulador de bucle `8` y condición de sensor `BAJA`. La ejecución también comprobó que los tipos de bloque usados pertenecen al workspace real. Esta cobertura técnica no convierte esos patrones en fixtures curriculares aprobados.


## Estado de integración de la auditoría

La matriz visual con estados Blockly y la regresión de programas compuestos quedaron integradas en `main` mediante PR #1, commit `e73e4983ed8dc9358dcf36aed61353af2a4d3322`. CI de push y pull request en la cabeza previa a la fusión aprobaron. El alcance de la auditoría visual es de 42 capturas y cinco estados Blockly; no equivale a revisión individual de todos los retos, validación con estudiantes ni auditoría especializada del SVG interno de Blockly.
