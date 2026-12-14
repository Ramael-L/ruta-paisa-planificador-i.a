'use strict';

const { ABB } = require('../estructuras/abb');
const { estaciones } = require('../dominio/red');

function construirIndice(datos = estaciones) {
  const arbol = new ABB();
  for (const estacion of datos) arbol.insertar(estacion.codigo, estacion);
  return arbol;
}

if (require.main === module) {
  const indice = construirIndice();
  console.log(indice.buscar(56), indice.buscar(99));
  console.log('Mínimo y máximo:', indice.minimo(), indice.maximo());
}

module.exports = { construirIndice };
