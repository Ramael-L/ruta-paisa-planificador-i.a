'use strict';

const { lineas } = require('../dominio/red');
const { NodoArbol, preorden, altura } = require('../estructuras/arbol');

function crearJerarquia() {
  const ramas = Object.entries(lineas).map(([linea, codigos]) =>
    new NodoArbol(`Línea ${linea}`, codigos.map(codigo => new NodoArbol(codigo))));
  return new NodoArbol('Red Ruta Paisa', ramas);
}

if (require.main === module) {
  const raiz = crearJerarquia();
  console.log(preorden(raiz));
  console.log('Altura:', altura(raiz));
}

module.exports = { crearJerarquia };
