'use strict';

const tareas = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'];
const conCiclo = [
  ['T1', 'T2'], ['T5', 'T3'], ['T2', 'T4'],
  ['T3', 'T4'], ['T4', 'T5'], ['T4', 'T6'],
];
const corregidas = conCiclo.map(([a, b]) => a === 'T4' && b === 'T5' ? ['T2', 'T5'] : [a, b]);

function planificarMantenimiento(dependencias, listaTareas = []) {
  const adyacencias = new Map(listaTareas.map(tarea => [tarea, new Set()]));
  for (const [antes, despues] of dependencias) {
    if (!adyacencias.has(antes)) adyacencias.set(antes, new Set());
    if (!adyacencias.has(despues)) adyacencias.set(despues, new Set());
    adyacencias.get(antes).add(despues);
  }
  const estado = new Map();
  const pila = [];
  const orden = [];
  let ciclo = null;
  function visitar(tarea) {
    estado.set(tarea, 'en curso');
    pila.push(tarea);
    for (const siguiente of adyacencias.get(tarea)) {
      if (estado.get(siguiente) === 'en curso') {
        ciclo = [...pila.slice(pila.indexOf(siguiente)), siguiente];
        return false;
      }
      if (!estado.has(siguiente) && !visitar(siguiente)) return false;
    }
    pila.pop();
    estado.set(tarea, 'lista');
    orden.push(tarea);
    return true;
  }
  for (const tarea of adyacencias.keys()) {
    if (!estado.has(tarea) && !visitar(tarea)) return { ciclo, orden: null };
  }
  return { ciclo: null, orden: orden.reverse() };
}

if (require.main === module) {
  console.log(planificarMantenimiento(conCiclo, tareas));
  console.log(planificarMantenimiento(corregidas, tareas));
}
module.exports = { tareas, conCiclo, corregidas, planificarMantenimiento };
