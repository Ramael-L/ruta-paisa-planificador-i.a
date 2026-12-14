'use strict';

function bfs(grafo, origen, destino, cerradas = new Set()) {
  if (!grafo.tiene(origen) || !grafo.tiene(destino)) return null;
  if (cerradas.has(origen) || cerradas.has(destino)) return null;

  const cola = [origen];
  const padres = new Map([[origen, null]]);
  for (let frente = 0; frente < cola.length && !padres.has(destino); frente++) {
    const codigo = cola[frente];
    for (const [vecino, linea] of grafo.vecinos(codigo)) {
      if (padres.has(vecino) || cerradas.has(vecino)) continue;
      padres.set(vecino, { codigo, linea });
      cola.push(vecino);
    }
  }
  if (!padres.has(destino)) return null;

  const camino = [];
  const lineas = [];
  for (let codigo = destino; codigo !== null;) {
    camino.push(codigo);
    const padre = padres.get(codigo);
    if (padre) lineas.push(padre.linea);
    codigo = padre?.codigo ?? null;
  }
  camino.reverse();
  lineas.reverse();
  let transbordos = 0;
  for (let i = 1; i < lineas.length; i++) {
    if (lineas[i] !== lineas[i - 1]) transbordos++;
  }
  return { camino, lineas, tramos: lineas.length, transbordos };
}

module.exports = { bfs };
