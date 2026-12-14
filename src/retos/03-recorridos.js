'use strict';

const { construirIndice } = require('./02-indice');

if (require.main === module) {
  const indice = construirIndice();
  for (const orden of ['preorden', 'inorden', 'postorden']) console.log(orden, indice.recorrer(orden));
}
