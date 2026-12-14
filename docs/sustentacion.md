# Guion de sustentación (5 minutos)

1. **0:00–0:45.** El árbol general representa la relación red → línea → estación → servicio. El ABB tiene otro objetivo: localizar por código y recorrer las claves en orden.
2. **0:45–1:35.** Corre `node src/indice.js`. Explica por qué una inserción ascendente convierte el ABB en una cadena. Compara alturas 6 y 19.
3. **1:35–2:40.** Corre `node src/planificador.js 10 59` y repite añadiendo `--cerradas 56`. DFS usa una pila y sirve para explorar componentes; BFS usa una cola y encuentra el mínimo de tramos porque todas las conexiones cuestan un tramo. Los padres sirven para reconstruir el camino.
4. **2:40–3:45.** Muestra duplicados y demanda. El conjunto detecta claves repetidas y la ventana evita sumar repetidamente los mismos minutos.
5. **3:45–5:00.** Corre `node src/planificador.js --mantenimiento` y `node pruebas/todo.js`. Explica que regresar a una tarea en curso prueba que hay un ciclo y no se puede programar el plan original.

No se registra revisión por un compañero ni presentación hasta que ocurran.
