'use strict';

const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const path = require('node:path');
const { crearJerarquia } = require('../src/retos/01-jerarquia');
const { preorden, altura } = require('../src/NodoArbol');
const { ArbolBusqueda } = require('../src/ArbolBusqueda');
const { generarInforme } = require('../src/indice');
const { crearGrafo } = require('../src/red');
const { dfsRecursivo, dfsIterativo, componentes, estacionesCriticas } = require('../src/retos/cierres');
const { bfs } = require('../src/retos/rutas');
const { detectarDuplicados, validaciones } = require('../src/retos/duplicados');
const { porMinuto, horaPico, generarValidaciones, estacionesMasUsadas } = require('../src/retos/demanda');
const { tareas, conCiclo, corregidas, planificarMantenimiento } = require('../src/retos/mantenimiento');

let correctas = 0;
let fallidas = 0;
function prueba(nombre, ejecutar) {
  try {
    ejecutar();
    correctas++;
    console.log('OK:', nombre);
  } catch (error) {
    fallidas++;
    console.error('FALLA:', nombre, '\n', error.message);
  }
}

const grafo = crearGrafo();
const informe = generarInforme();
prueba('Jerarquía recursiva con servicios de estaciones', () => {
  const arbol = crearJerarquia();
  assert.equal(arbol.valor, 'Red Ruta Paisa');
  assert.equal(altura(arbol), 3);
  const recorrido = preorden(arbol);
  assert.ok(recorrido.includes('Bicicletas públicas'));
  assert.ok(recorrido.includes('Ascensor'));
  assert.ok(recorrido.includes('Parqueadero'));
});
prueba('ABB existente, ausente y sin claves duplicadas', () => {
  assert.equal(informe.existente.valor.nombre, 'Estadio');
  assert.equal(informe.inexistente.encontrado, false);
  const abb = new ArbolBusqueda();
  assert.equal(abb.minimo(), null);
  assert.equal(abb.insertar(10), true);
  assert.equal(abb.insertar(10), false);
  assert.deepEqual(abb.inorden(), [10]);
});
prueba('ABB extremos, alturas y rango inclusivo', () => {
  assert.equal(informe.minimo.nombre, 'Niquía');
  assert.equal(informe.maximo.nombre, 'La Estrella');
  assert.equal(informe.altura, 6);
  assert.equal(informe.alturaAscendente, 19);
  assert.deepEqual(informe.rango, [10, 20, 25, 27, 29, 30]);
});
prueba('ABB recorrido en los tres órdenes', () => {
  assert.deepEqual(informe.preorden, [50,30,20,10,25,27,29,40,35,45,70,60,52,56,54,58,59,65,80,90]);
  assert.deepEqual(informe.inorden, [10,20,25,27,29,30,35,40,45,50,52,54,56,58,59,60,65,70,80,90]);
  assert.deepEqual(informe.postorden, [10,29,27,25,20,35,45,40,30,54,59,58,56,52,65,60,90,80,70,50]);
});
prueba('Grafo simétrico con 20 estaciones y 21 aristas', () => {
  assert.equal(grafo.vertices().length, 20);
  assert.equal(grafo.numeroAristas(), 21);
  for (const a of grafo.vertices()) {
    for (const [b, linea] of grafo.vecinos(a)) assert.equal(grafo.vecinos(b).get(a), linea);
  }
});
prueba('DFS recursivo e iterativo concuerdan; cierre de Estadio', () => {
  assert.deepEqual(dfsRecursivo(grafo, 10), dfsIterativo(grafo, 10));
  assert.equal(dfsIterativo(grafo, 10).length, 20);
  assert.equal(componentes(grafo).length, 1);
  const componentesCierre = componentes(grafo, new Set([56]));
  assert.equal(componentesCierre.length, 2);
  assert.ok(componentesCierre.some(c => c.length === 2 && c.includes(58) && c.includes(59)));
  const criticas = estacionesCriticas(grafo);
  assert.ok(criticas.includes(56));
  assert.ok(!criticas.includes(59));
});
prueba('BFS de Niquía a San Javier: siete tramos', () => {
  assert.deepEqual(bfs(grafo, 10, 59), {
    camino: [10, 20, 30, 35, 40, 56, 58, 59],
    lineas: ['A', 'A', 'A', 'A', 'T', 'B', 'B'], tramos: 7, transbordos: 2,
  });
});
prueba('BFS de Santo Domingo a Poblado y de La Estrella a Floresta', () => {
  assert.deepEqual(bfs(grafo, 29, 70).camino, [29, 27, 25, 30, 35, 40, 56, 65, 70]);
  assert.deepEqual(bfs(grafo, 90, 58).camino, [90, 80, 70, 65, 56, 58]);
});
prueba('BFS sin ruta, inexistente e igual origen/destino', () => {
  assert.equal(bfs(grafo, 10, 59, new Set([56])), null);
  assert.equal(bfs(grafo, 10, 33), null);
  assert.deepEqual(bfs(grafo, 10, 10), { camino: [10], lineas: [], tramos: 0, transbordos: 0 });
  assert.equal(bfs(grafo, 10, 10, new Set([10])), null);
});
prueba('Dos validaciones duplicadas por 6000', () => {
  const resultado = detectarDuplicados(validaciones);
  assert.equal(resultado.duplicados.length, 2);
  assert.equal(resultado.montoACorregir, 6000);
  assert.deepEqual(detectarDuplicados([]), { duplicados: [], montoACorregir: 0 });
});
prueba('Ventana de cinco minutos y casos borde', () => {
  assert.deepEqual(horaPico(porMinuto, 5), { inicio: 14, total: 1630 });
  assert.deepEqual(horaPico([-9, -2, -4], 1), { inicio: 1, total: -2 });
  assert.deepEqual(horaPico([1, 1], 1), { inicio: 0, total: 1 });
  assert.equal(horaPico([1], 0), null);
});
prueba('Generador determinista de 50k validaciones y ranking', () => {
  const registros = generarValidaciones();
  assert.equal(registros.length, 50000);
  assert.deepEqual(registros.slice(0, 3), generarValidaciones(3));
  assert.equal(estacionesMasUsadas(registros, 20).reduce((n, fila) => n + fila.total, 0), 50000);
  assert.deepEqual(estacionesMasUsadas([{ estacion: 20 }, { estacion: 10 }], 1), [{ estacion: 10, total: 1 }]);
});
prueba('Ciclo real y orden de mantenimiento respeta todas las dependencias', () => {
  const primero = planificarMantenimiento(conCiclo, tareas);
  assert.equal(primero.orden, null);
  assert.equal(primero.ciclo.at(-1), primero.ciclo[0]);
  for (let i = 1; i < primero.ciclo.length; i++) {
    assert.ok(conCiclo.some(([a, b]) => a === primero.ciclo[i - 1] && b === primero.ciclo[i]));
  }
  const { ciclo, orden } = planificarMantenimiento(corregidas, tareas);
  assert.equal(ciclo, null);
  assert.deepEqual([...orden].sort(), tareas);
  for (const [a, b] of corregidas) assert.ok(orden.indexOf(a) < orden.indexOf(b));
});
prueba('CLI real de ruta, cierres y mantenimiento', () => {
  const entrada = path.resolve(__dirname, '../src/planificador.js');
  assert.match(execFileSync(process.execPath, [entrada, '10', '59'], { encoding: 'utf8' }), /Niquía.*San Javier/);
  const cierre = spawnSync(process.execPath, [entrada, '10', '59', '--cerradas', '56'], { encoding: 'utf8' });
  assert.equal(cierre.status, 1);
  assert.match(cierre.stdout, /No hay ruta/);
  assert.match(execFileSync(process.execPath, [entrada, '--mantenimiento'], { encoding: 'utf8' }), /Orden corregido/);
});
console.log(`\nResultado: ${correctas} OK / ${fallidas} FALLA`);
if (fallidas) process.exitCode = 1;
