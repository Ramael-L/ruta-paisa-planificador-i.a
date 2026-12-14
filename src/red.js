'use strict';

const { Grafo } = require('./estructuras/grafo');
const { codigos, lineas, estaciones } = require('./dominio/red');

function crearGrafo() {
  const grafo = new Grafo();
  for (const codigo of codigos) grafo.agregarVertice(codigo);
  for (const [linea, paradas] of Object.entries(lineas)) {
    for (let i = 1; i < paradas.length; i++) grafo.agregarArista(paradas[i - 1], paradas[i], linea);
  }
  return grafo;
}

if (require.main === module) {
  const grafo = crearGrafo();
  console.log('Estaciones:', grafo.vertices().length, '| Conexiones:', grafo.numeroAristas());
  console.log('Estaciones de grado superior a 2:', estaciones.filter(estacion => grafo.vecinos(estacion.codigo).size > 2));
  for (const codigo of grafo.vertices()) console.log(codigo, '→', [...grafo.vecinos(codigo)]);
}

module.exports = { crearGrafo };
