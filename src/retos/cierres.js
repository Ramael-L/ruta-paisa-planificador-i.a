'use strict';

function dfsRecursivo(grafo, origen, cerradas = new Set()) {
  const visitadas = new Set();
  function visitar(codigo) {
    if (!grafo.tiene(codigo) || cerradas.has(codigo) || visitadas.has(codigo)) return;
    visitadas.add(codigo);
    for (const vecino of grafo.vecinos(codigo).keys()) visitar(vecino);
  }
  visitar(origen);
  return [...visitadas];
}

function dfsIterativo(grafo, origen, cerradas = new Set()) {
  const visitadas = new Set();
  const pila = [origen];
  while (pila.length) {
    const codigo = pila.pop();
    if (!grafo.tiene(codigo) || cerradas.has(codigo) || visitadas.has(codigo)) continue;
    visitadas.add(codigo);
    const vecinos = [...grafo.vecinos(codigo).keys()];
    for (let i = vecinos.length - 1; i >= 0; i--) pila.push(vecinos[i]);
  }
  return [...visitadas];
}

function componentes(grafo, cerradas = new Set()) {
  const visitadas = new Set();
  const partes = [];
  for (const codigo of grafo.vertices()) {
    if (cerradas.has(codigo) || visitadas.has(codigo)) continue;
    const parte = dfsIterativo(grafo, codigo, cerradas);
    for (const vecino of parte) visitadas.add(vecino);
    partes.push(parte);
  }
  return partes;
}

function estacionesCriticas(grafo) {
  const sinCierre = componentes(grafo).length;
  return grafo.vertices().filter(codigo => componentes(grafo, new Set([codigo])).length > sinCierre);
}

module.exports = { dfsRecursivo, dfsIterativo, componentes, estacionesCriticas };
