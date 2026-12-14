# Guía de estudio y sustentación · Ruta Paisa

Esta guía cubre los 12 MiniRetos de la Semana 4 de Algoritmia 2. El proyecto es un ejercicio de Node.js, no un servicio oficial del Metro de Medellín. Abre la terminal en la raíz del repositorio y ejecuta los comandos desde allí. Requiere Node.js 18 o posterior, sin paquetes externos.

## Antes de comenzar

- **Árbol general:** representa la jerarquía red → línea → estación → servicios. Una línea puede tener muchos hijos.
- **ABB:** ordena las estaciones por código para buscarlas. Un nodo tiene como máximo dos hijos.
- **Grafo:** representa las conexiones reales del ejercicio entre estaciones. Puede tener rutas alternativas y ciclos.
- **Grafo dirigido:** representa dependencias de tareas. Si A precede a B, eso no significa que B preceda a A.

## 01. Jerarquía de la red

- **Qué es.** Un árbol general para ver cómo se agrupan las estaciones y servicios. No se usa para encontrar viajes.
- **Archivos.** `src/retos/01-jerarquia.js` monta el árbol; `src/estructuras/arbol.js` define `NodoArbol`, `preorden` y `altura`. `src/NodoArbol.js` expone el módulo.
- **Cómo funciona.** Cada nodo tiene un valor y una lista de hijos. El recorrido visita primero el nodo y luego llama a la misma función para cada hijo. Una estación de intercambio puede estar listada bajo más de una línea; sus servicios se muestran una sola vez.
- **Prueba.** `node src/retos/01-jerarquia.js`. La raíz es Red Ruta Paisa; San Antonio tiene Bicicletas públicas y Ascensor, Poblado tiene Parqueadero. La altura de 3 cuenta aristas.
- **Sustentación.** ¿Por qué no es un ABB? Porque el orden depende de la relación de pertenencia, no del código, y un nodo puede tener más de dos hijos.

## 02. Índice de estaciones con ABB

- **Qué es.** Un árbol binario de búsqueda por código de estación.
- **Archivos.** `src/estructuras/abb.js` contiene la clase; `src/retos/02-indice.js` carga las estaciones, y `src/ArbolBusqueda.js` expone la clase.
- **Cómo funciona.** Para insertar o buscar, compara el código con el del nodo actual: menor, izquierda; mayor, derecha; igual, coincidencia. No agrega códigos repetidos. La búsqueda cuenta los nodos comparados y devuelve pistas para distinguir entre encontrado y ausente. El mínimo y máximo se alcanzan yendo todo a la izquierda o todo a la derecha, respectivamente.
- **Prueba.** `node src/retos/02-indice.js` o `node src/indice.js`. El 56 es Estadio; 33 no existe; 10 y 90 corresponden a Niquía y La Estrella.
- **Sustentación.** ¿La búsqueda es siempre O(log n)? No. Es O(h), donde h es la altura; un árbol parecido a una cadena puede tardar O(n).

## 03. Tres recorridos del ABB

- **Qué es.** Tres formas de decidir cuándo anotar la clave del nodo actual.
- **Archivos.** `src/estructuras/abb.js` implementa `recorrer`; `src/retos/03-recorridos.js` muestra los tres órdenes.
- **Cómo funciona.** Preorden: raíz, izquierda, derecha. Inorden: izquierda, raíz, derecha. Postorden: izquierda, derecha, raíz. El caso base es un nodo inexistente.
- **Prueba.** `node src/retos/03-recorridos.js`. Preorden comienza en 50; inorden empieza 10, 20, 25 y termina en 90; postorden termina en 50. Si dibujas el árbol, puedes seguir el resultado en [el diagrama](arbol.md).
- **Sustentación.** ¿Por qué Inorden sale ascendente? En cada nodo, su izquierda contiene claves menores y su derecha contiene mayores.

## 04. Altura, rango y primera versión

- **Qué es.** Medir la profundidad máxima para entender el costo y listar solo códigos en un intervalo.
- **Archivos.** `src/estructuras/abb.js`, `src/retos/04-altura-rango.js` y el reporte `src/indice.js`.
- **Cómo funciona.** La altura es 1 más la mayor altura de los dos hijos; vacío = −1 y hoja = 0. Para el rango la función omite la rama que no puede contener claves dentro del intervalo. Luego se construye un segundo árbol con las mismas estaciones ordenadas ascendentemente para comparar.
- **Prueba.** `node src/indice.js`. El original tiene altura 6; el ascendente, 19. El rango 10..30 incluye 10, 20, 25, 27, 29 y 30. `node src/retos/04-altura-rango.js` muestra otro intervalo, 25..45.
- **Sustentación.** ¿Por qué la cadena ascendente tiene 19 aristas con 20 nodos? Cada clave nueva es mayor que las anteriores, así que todas quedan en una sola rama derecha.

## 05. Grafo y conexiones de las líneas

- **Qué es.** La red de viajes, distinta de los dos árboles.
- **Archivos.** `src/dominio/red.js` guarda datos; `src/estructuras/grafo.js` y `src/Grafo.js` definen y exponen la clase; `src/red.js` arma el grafo.
- **Cómo funciona.** Un Map principal tiene un Map de vecinos por estación. Para cada par consecutivo de las líneas A, B, K y T se agrega el vecino en ambos sentidos y se guarda la letra de la línea. El conteo divide entre dos porque una conexión se registra desde ambos extremos. Para saber el grado, se cuenta el número de vecinos.
- **Prueba.** `node src/red.js`. Verifica 20 estaciones, 21 conexiones. Hospital (40) tiene grado 3: comunica con 35 (A), 45 (A) y 56 (T).
- **Sustentación.** ¿Por qué una lista de adyacencia? En esta red cada estación conecta con pocas: se guardan los vecinos que sí existen y no una matriz completa de n × n.

## 06. DFS, cierres y estaciones críticas

- **Qué es.** Una búsqueda que profundiza antes de cambiar de rama; ayuda a saber qué queda conectado.
- **Archivo.** `src/retos/cierres.js`: DFS recursivo, DFS iterativo, componentes y estaciones críticas.
- **Cómo funciona.** La versión recursiva usa la pila de llamadas y la iterativa una pila con push/pop. Un conjunto de visitadas evita repeticiones y otro conjunto indica las estaciones cerradas. Para cubrir todo el grafo, se empieza un recorrido nuevo en cada vértice no visitado. Para hallar estaciones críticas se simula cerrar cada una.
- **Prueba.** `node pruebas/todo.js`, bloque DFS. Para inspeccionar el cierre en consola: `node -e "const {crearGrafo}=require('./src/red'); const {componentes}=require('./src/retos/cierres'); console.log(componentes(crearGrafo(),new Set([56])))"`. Estadio cerrado separa el par Floresta y San Javier del resto.
- **Sustentación.** ¿Que una estación tenga muchos vecinos basta para decir que es crítica? No. Debe aumentar la cantidad de componentes al cerrarla; puede haber desvíos.

## 07. BFS y ruta con menos tramos

- **Qué es.** Una búsqueda por capas: primero las estaciones que están a un tramo, después las de dos, etc.
- **Archivo.** `src/retos/rutas.js`: función `bfs`.
- **Cómo funciona.** Usa una cola que lee con un índice en vez de sacar el primer elemento con shift. Al descubrir una estación, guarda el padre y la línea del tramo. Si alcanza el destino, vuelve por los padres y da la vuelta al resultado. Los transbordos son cambios entre líneas consecutivas.
- **Prueba.** `node src/planificador.js 10 59`. El resultado es 10 → 20 → 30 → 35 → 40 → 56 → 58 → 59; son 7 tramos y 2 transbordos. El camino 10 → 10 tiene 0 tramos.
- **Sustentación.** ¿BFS también encuentra el viaje más rápido? Solo si la métrica es número de tramos de igual costo. No calcula tiempos ni intenta minimizar transbordos.

## 08. Consola del planificador

- **Qué es.** El punto de entrada para consultar una ruta sin abrir el código.
- **Archivo.** `src/planificador.js`. La red, los recorridos y la entrada de consola están separados.
- **Cómo funciona.** Valida los argumentos de Node, construye el conjunto de cierres, llama a BFS y luego convierte códigos en nombres para imprimir el camino. La salida distingue una consulta inválida de una ruta válida que no existe.
- **Prueba.** `node src/planificador.js 10 59 --cerradas 56`: sin ruta, estado 1. `node src/planificador.js 10 33`: código inválido, estado 2. `node src/planificador.js 40 65`: 2 tramos, 0 transbordos, estado 0.
- **Sustentación.** ¿Qué pasa si cierro el origen o destino? BFS no inicia la búsqueda y el programa informa que no hay ruta.

## 09. Detectar validaciones duplicadas

- **Qué es.** Identificar registros repetidos, sin confundirlos con viajes legítimos a otra hora.
- **Archivo.** `src/retos/duplicados.js`.
- **Cómo funciona.** Cada registro se representa con la clave tarjeta|estación|hora. Un Set guarda las claves que ya aparecieron. Cada aparición posterior entra en la lista de duplicados y suma su monto a `montoACorregir`.
- **Prueba.** `node src/retos/duplicados.js`. Se detectan T-101 en la 50 a las 07:02 y T-330 en la 56 a las 07:05. Total: 6.000. T-205 a las 07:02 y a las 07:09 no son duplicados.
- **Sustentación.** ¿Por qué usar Set y no buscar en toda la lista cada vez? Permite comprobar si la clave ya existe en tiempo promedio constante por registro.

## 10. Hora pico y estaciones más usadas

- **Qué es.** Hallar el bloque consecutivo de k minutos con más validaciones y ordenar estaciones por frecuencias.
- **Archivo.** `src/retos/demanda.js`: `horaPico`, `estacionesMasUsadas` y `generarValidaciones`.
- **Cómo funciona.** Calcula la primera suma. Al mover la ventana un minuto, resta el dato que salió, suma el que entró y conserva el mejor inicio. En empate conserva el primero. La clasificación usa Map para contar, ordena por total descendente y desempata por código ascendente. El generador tiene una semilla fija para repetir el lote.
- **Prueba.** `node src/retos/demanda.js`. Con k = 5, el pico empieza a las 06:14 y suma 1.630 validaciones; la tabla se calcula con 50.000 registros generados.
- **Sustentación.** ¿Por qué no se vuelve a sumar toda la ventana? Se repiten k−1 minutos. Ajustar la suma ahorra ese trabajo y produce O(n) en vez de O(n × k).

## 11. Mantenimiento sin dependencias circulares

- **Qué es.** Validar el orden de tareas cuando unas deben ocurrir antes que otras.
- **Archivo.** `src/retos/mantenimiento.js`.
- **Cómo funciona.** Modela cada restricción con una arista dirigida. DFS marca cada tarea como en curso o lista; volver a una tarea en curso prueba un ciclo. Cuando no hay ciclo agrega cada tarea al terminar y finalmente invierte el orden.
- **Prueba.** `node src/planificador.js --mantenimiento`. El ciclo T3 → T4 → T5 → T3 puede salir rotado como T4 → T5 → T3 → T4. Al cambiar T4 → T5 por T2 → T5 se obtiene T1 → T2 → T5 → T3 → T4 → T6.
- **Sustentación.** ¿Por qué no basta con quitar cualquier flecha del ciclo? Eliminar una rompe el ciclo, pero la corrección debe representar una dependencia operativa válida.

## 12. Pruebas, entregable y sustentación

- **Qué es.** Reunir resultados concretos que demuestren que cada componente funciona.
- **Archivos.** `pruebas/todo.js` ejecuta aserciones y comandos reales; `README.md` explica ejecución; `BITACORA.md` documenta trazas; [sustentación](sustentacion.md) propone una práctica oral de cinco minutos.
- **Cómo funciona.** Cada bloque de pruebas imprime OK o FALLA y, si alguna falla, el programa devuelve un estado distinto de cero. Las pruebas comprueban salidas esperadas, no solo que el programa abra.
- **Prueba.** `node pruebas/todo.js`. El conjunto incluye ABB, grafos, rutas, cierres, carga de 50.000 registros y validación de todas las restricciones del orden topológico.
- **Sustentación.** ¿Qué tres demostraciones harías en vivo? El ABB ordenado para mostrar el efecto de la altura, la ruta 10 → 59 normal y con cierre, y el plan inicial con ciclo frente al corregido. Luego enseña las pruebas.

## Cómo estudiar con esta guía

Haz una demostración sin leer, explica qué entrada recibe y predice la salida antes de presionar Enter. Para probar que entendiste el grafo, cambia el cierre del ejemplo; para practicar arreglos, mueve una ventana de tamaño tres sobre cinco datos a mano. La guía no certifica una revisión por compañeros ni una sustentación que aún no se ha realizado.
