'use strict';

const { estaciones } = require('../dominio/red');
const { construirIndice } = require('./02-indice');

if (require.main === module) {
  const indice = construirIndice();
  const ordenado = construirIndice([...estaciones].sort((a, b) => a.codigo - b.codigo));
  console.log('Altura original, ordenada:', indice.altura(), ordenado.altura());
  console.log('Rango 25..45:', indice.rango(25, 45));
}
