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
