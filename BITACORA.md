# Bitácora de Ruta Paisa

## Día 1: árboles
- La red organizativa agrupa las estaciones por líneas y se recorre con recursión. El ABB es otro árbol: izquierda para claves menores y derecha para las mayores.
- El ABB carga 20 claves en el orden oficial. Con ese orden su altura es 6 aristas. Si las 20 claves se insertan en orden ascendente, la altura sube a 19: cada estación queda a la derecha de la anterior.
- Preorden visita raíz, izquierda y derecha; inorden visita izquierda, raíz y derecha; postorden visita izquierda, derecha y raíz.
- Inorden esperado: 10, 20, 25, 27, 29, 30, 35, 40, 45, 50, 52, 54, 56, 58, 59, 60, 65, 70, 80, 90.
- Rango de 25 a 45 inclusive: 25, 27, 29, 30, 35, 40 y 45.

## Día 2: grafo, DFS y BFS
- La lista de adyacencias usa un `Map` de estación a vecinos. Cada vecino tiene la letra de la línea. Son 20 vértices y 21 aristas no dirigidas.
- DFS usa una pila, explícita o de llamadas. Desde 30, la versión recursiva entra a 20, luego 10 y regresa a 20 y 30. Si se cierra 25, desde 30 ya no puede entrar a la rama de 27 y 29.
- BFS del 40 al 65, mostrando la cola pendiente: [40] → [35,45,56] → [45,56,30] → [56,30,50]. Al procesar 56 descubre 65 (entre sus vecinos) y finaliza. Los padres dan 40 → 56 → 65.
- La búsqueda minimiza tramos, no transbordos, duración ni precio. Dos rutas con igual cantidad de tramos pueden producir resultados diferentes.

## Día 3: operaciones y mantenimiento
- La clave `tarjeta|estacion|hora` guarda la primera validación. El ejemplo tiene dos repeticiones: 6.000 por corregir. Viajar en la misma estación a otra hora no cuenta como duplicado.
- La ventana de cinco minutos resta el minuto que sale y suma el que entra. Resultado del ejemplo: 06:14, con 1.630 validaciones. El lote generado de 50.000 filas usa semilla fija; los conteos son repetibles.
- El DFS dirigido separa las tareas en curso de las ya finalizadas. Detecta el ciclo T3 → T4 → T5 → T3 (la salida puede mostrar una rotación equivalente).
- Reemplazar T4 → T5 por T2 → T5 permite ordenar T1, T2, T5, T3, T4 y T6. Antes de considerar el orden correcto, las pruebas verifican cada dependencia.
- Esta versión se preparó con asistencia de IA. La validación técnica y el guion no sustituyen la revisión del código por parte del estudiante.

## Complejidad y decisiones

| Operación | Tiempo | Por qué |
| --- | --- | --- |
| Inserción y búsqueda del ABB | O(h) | Solo baja por una rama; la altura h puede crecer hasta n |
| Recorridos y altura del ABB | O(n) | Visita una vez cada clave |
| Listado por rango | O(h + k) | Poda ramas fuera del rango; k es la cantidad devuelta |
| DFS y BFS | O(V + E) | Visita vértices y revisa cada lista de vecinos |
| Estaciones críticas | O(V × (V + E)) | Prueba el cierre de cada estación |
| Duplicados y ventana deslizante | O(n) | Una pasada y trabajo constante promedio por registro |
| Clasificación de estaciones | O(n + s log s) | Cuenta n registros y ordena s estaciones distintas |
| Ciclo y orden topológico | O(V + E) | Visita las tareas y dependencias una vez; la ruta del primer ciclo se reconstruye una vez |

Un grafo con listas ocupa O(V + E), frente a O(V²) de una matriz. En la lista cada par vecino contiene su línea; en una matriz la consulta directa de si existe una arista es O(1), pero al recorrer vecinos examinaría una fila completa.
