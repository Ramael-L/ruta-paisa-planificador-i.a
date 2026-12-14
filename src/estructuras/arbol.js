'use strict';

class NodoArbol {
  constructor(valor, hijos = []) {
    this.valor = valor;
    this.hijos = hijos;
  }
}

function preorden(raiz) {
  const resultado = [];
  function visitar(nodo) {
    if (!nodo) return;
    resultado.push(nodo.valor);
    for (const hijo of nodo.hijos) visitar(hijo);
  }
  visitar(raiz);
  return resultado;
}

function altura(raiz) {
  if (!raiz) return -1;
  return raiz.hijos.reduce((mayor, hijo) => Math.max(mayor, 1 + altura(hijo)), 0);
}

module.exports = { NodoArbol, preorden, altura };
