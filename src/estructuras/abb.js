'use strict';

class ABB {
  constructor() {
    this.raiz = null;
  }

  insertar(codigo, valor = codigo) {
    if (!Number.isInteger(codigo)) throw new TypeError('La clave debe ser un entero');
    const nuevo = { codigo, valor, izquierdo: null, derecho: null };
    if (!this.raiz) {
      this.raiz = nuevo;
      return true;
    }
    let nodo = this.raiz;
    while (true) {
      if (nodo.codigo === codigo) return false;
      const lado = codigo < nodo.codigo ? 'izquierdo' : 'derecho';
      if (!nodo[lado]) {
        nodo[lado] = nuevo;
        return true;
      }
      nodo = nodo[lado];
    }
  }

  buscar(codigo) {
    let nodo = this.raiz;
    let comparaciones = 0;
    while (nodo) {
      comparaciones++;
      if (nodo.codigo === codigo) return { valor: nodo.valor, encontrado: true, comparaciones };
      nodo = codigo < nodo.codigo ? nodo.izquierdo : nodo.derecho;
    }
    return { valor: null, encontrado: false, comparaciones };
  }

  recorrer(orden = 'inorden') {
    if (!['preorden', 'inorden', 'postorden'].includes(orden)) {
      throw new RangeError('Orden de recorrido no admitido');
    }
    const resultado = [];
    function visitar(nodo) {
      if (!nodo) return;
      if (orden === 'preorden') resultado.push(nodo.codigo);
      visitar(nodo.izquierdo);
      if (orden === 'inorden') resultado.push(nodo.codigo);
      visitar(nodo.derecho);
      if (orden === 'postorden') resultado.push(nodo.codigo);
    }
    visitar(this.raiz);
    return resultado;
  }

  preorden() { return this.recorrer('preorden'); }
  inorden() { return this.recorrer('inorden'); }
  postorden() { return this.recorrer('postorden'); }

  altura() {
    function medir(nodo) {
      return nodo ? 1 + Math.max(medir(nodo.izquierdo), medir(nodo.derecho)) : -1;
    }
    return medir(this.raiz);
  }

  rango(desde, hasta) {
    if (desde > hasta) return [];
    const claves = [];
    function visitar(nodo) {
      if (!nodo) return;
      if (desde < nodo.codigo) visitar(nodo.izquierdo);
      if (desde <= nodo.codigo && nodo.codigo <= hasta) claves.push(nodo.codigo);
      if (nodo.codigo < hasta) visitar(nodo.derecho);
    }
    visitar(this.raiz);
    return claves;
  }

  minimo(nodo = this.raiz) {
    if (!nodo) return null;
    while (nodo.izquierdo) nodo = nodo.izquierdo;
    return nodo.codigo;
  }

  maximo(nodo = this.raiz) {
    if (!nodo) return null;
    while (nodo.derecho) nodo = nodo.derecho;
    return nodo.codigo;
  }
}

module.exports = { ABB };
