'use strict';

const { estaciones } = require('./dominio/red');
const { construirIndice } = require('./retos/02-indice');

function generarInforme() {
  const original = construirIndice();
  const ascendente = construirIndice([...estaciones].sort((a, b) => a.codigo - b.codigo));
  return {
    existente: original.buscar(56),
    inexistente: original.buscar(33),
    minimo: original.buscar(original.minimo()).valor,
    maximo: original.buscar(original.maximo()).valor,
    preorden: original.preorden(),
    inorden: original.inorden(),
    postorden: original.postorden(),
    rango: original.rango(10, 30),
    altura: original.altura(),
    alturaAscendente: ascendente.altura(),
    comparacionesOriginal: original.buscar(59).comparaciones,
    comparacionesAscendente: ascendente.buscar(59).comparaciones,
  };
}
if (require.main === module) console.log(generarInforme());
module.exports = { construirIndice, generarInforme };
