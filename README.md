# Ruta Paisa: planificador de viajes

Proyecto de la [Semana 4 de Algoritmia 2, RIWI](https://moodle.riwi.io/mod/page/view.php?id=7614), hecho en JavaScript para Node.js. La red de estaciones es la del ejercicio, no un servicio de transporte en vivo.

## Cómo ejecutarlo

Desde la raíz del repositorio, con Node.js 18 o posterior. No requiere instalar paquetes.

```sh
node src/retos/01-jerarquia.js           # Red, líneas, estaciones y servicios
node src/indice.js                      # ABB: búsquedas, extremos, recorridos y rango
node src/red.js                         # Vecinos y estaciones de grado > 2
node src/planificador.js 10 59           # Niquía a San Javier
node src/planificador.js 10 59 --cerradas 56
node src/retos/duplicados.js
node src/retos/demanda.js
node src/planificador.js --mantenimiento
node pruebas/todo.js
```

## Resultados del ejercicio

| Caso | Resultado |
| --- | --- |
| ABB original vs. orden ascendente | Altura 6 vs. 19 (en aristas) |
| Red bidireccional | 20 estaciones y 21 conexiones |
| Niquía → San Javier | 7 tramos, 2 transbordos |
| Santo Domingo → Poblado | 8 tramos, 3 transbordos |
| La Estrella → Floresta | 5 tramos, 2 transbordos |
| Cerrar Estadio (56) | Aísla Floresta y San Javier; quedan dos componentes |
| Cobros duplicados de la muestra | Dos, por 6.000 en total |
| Hora pico de cinco minutos | 06:14–06:18 inclusive, 1.630 validaciones |
| Plan original de mantenimiento | Presenta el ciclo T3 → T4 → T5 → T3 |
| Plan corregido | T1 → T2 → T5 → T3 → T4 → T6 |

BFS minimiza el número de tramos. Las letras indican la línea de cada tramo; un cambio de letra suma un transbordo. Si se agrega `--cerradas`, puedes dar uno o más códigos separados por comas o espacios. El comando devuelve 0 si tiene resultado, 1 si no encuentra ruta y 2 si los argumentos son inválidos.

## Dónde está cada MiniReto

| MiniReto | Archivo o comando principal |
| --- | --- |
| 1. Jerarquía | `src/retos/01-jerarquia.js` |
| 2. Índice | `src/retos/02-indice.js` |
| 3. Recorridos | `src/retos/03-recorridos.js` |
| 4. Consultas y altura | `src/retos/04-altura-rango.js`, `src/indice.js` |
| 5. Grafo | `src/red.js` |
| 6. DFS y cierres | `src/retos/cierres.js` |
| 7. BFS y rutas | `src/retos/rutas.js` |
| 8. Planificador | `src/planificador.js` |
| 9. Cobros duplicados | `src/retos/duplicados.js` |
| 10. Demanda y hora pico | `src/retos/demanda.js` |
| 11. Mantenimiento | `src/retos/mantenimiento.js` |
| 12. Verificación y sustentación | `pruebas/todo.js`, `docs/sustentacion.md` |

## Flujo de trabajo

- `feat/indice-estaciones`: jerarquía e índice. Hito `v0.1`.
- `feat/planificador-rutas`: grafo, cierres y rutas. Hito `v0.2`.
- `feat/analisis-operativo`: duplicados, demanda, mantenimiento y pruebas. Hito `v1.0`.

Los avances se registraron con Conventional Commits. Los recorridos se explican en la [bitácora](BITACORA.md), el árbol en el [diagrama](docs/arbol.md) y la práctica oral en el [guion](docs/sustentacion.md). Versión preparada con asistencia de IA.

## Guía de estudio
La [guía paso a paso de los 12 MiniRetos](docs/guia-miniretos.md) incluye archivos, ejemplos ejecutables y preguntas de sustentación.
