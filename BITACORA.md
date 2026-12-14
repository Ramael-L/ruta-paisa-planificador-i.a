# Bitácora de Ruta Paisa

## Día 1: árboles
- La red organizativa agrupa las estaciones por líneas y se recorre con recursión. El ABB es otro árbol: izquierda para claves menores y derecha para las mayores.
- El ABB carga 20 claves en el orden oficial. Con ese orden su altura es 6 aristas. Si las 20 claves se insertan en orden ascendente, la altura sube a 19: cada estación queda a la derecha de la anterior.
- Preorden visita raíz, izquierda y derecha; inorden visita izquierda, raíz y derecha; postorden visita izquierda, derecha y raíz.
- Inorden esperado: 10, 20, 25, 27, 29, 30, 35, 40, 45, 50, 52, 54, 56, 58, 59, 60, 65, 70, 80, 90.
- Rango de 25 a 45 inclusive: 25, 27, 29, 30, 35, 40 y 45.

