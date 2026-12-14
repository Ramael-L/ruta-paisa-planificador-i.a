'use strict';

class Grafo {
  constructor() {
    this.adyacencia = new Map();
  }

  agregarVertice(codigo) {
    if (!this.adyacencia.has(codigo)) this.adyacencia.set(codigo, new Map());
  }

  agregarArista(a, b, linea) {
    if (a === b) throw new Error('Una estación no se conecta consigo misma');
    this.agregarVertice(a);
    this.agregarVertice(b);
    this.adyacencia.get(a).set(b, linea);
    this.adyacencia.get(b).set(a, linea);
  }

  vecinos(codigo) { return this.adyacencia.get(codigo) ?? new Map(); }
  tiene(codigo) { return this.adyacencia.has(codigo); }
  vertices() { return [...this.adyacencia.keys()]; }
  numeroAristas() {
    return [...this.adyacencia.values()].reduce((total, vecinos) => total + vecinos.size, 0) / 2;
  }
}

module.exports = { Grafo };
