'use strict';

const { lineas, estaciones } = require('../dominio/red');
const { NodoArbol, preorden, altura } = require('../estructuras/arbol');

function crearJerarquia() {
  const nombres = new Map(estaciones.map(({ codigo, nombre }) => [codigo, nombre]));
  const servicios = new Map([[50, ['Bicicletas públicas', 'Ascensor']], [70, ['Parqueadero']]]);
  const unasVeces = new Set();
  const ramas = Object.entries(lineas).map(([linea, codigos]) =>
    new NodoArbol(`Línea ${linea}`, codigos.map(codigo => {
      const hojas = unasVeces.has(codigo) ? [] : (servicios.get(codigo) ?? []);
      unasVeces.add(codigo);
      return new NodoArbol(nombres.get(codigo), hojas.map(servicio => new NodoArbol(servicio)));
    })));
  return new NodoArbol('Red Ruta Paisa', ramas);
}

if (require.main === module) {
  const raiz = crearJerarquia();
  console.log(preorden(raiz));
  console.log('Altura:', altura(raiz));
}

module.exports = { crearJerarquia };
