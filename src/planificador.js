'use strict';

const { estaciones } = require('./dominio/red');
const { crearGrafo } = require('./red');
const { bfs } = require('./retos/rutas');
const { tareas, conCiclo, corregidas, planificarMantenimiento } = require('./retos/mantenimiento');

function convertirCodigo(texto) {
  return /^\d+$/.test(texto ?? '') ? Number(texto) : NaN;
}

function ejecutar(argumentos, salida = console) {
  if (argumentos.length === 1 && argumentos[0] === '--mantenimiento') {
    const inicial = planificarMantenimiento(conCiclo, tareas);
    const corregido = planificarMantenimiento(corregidas, tareas);
    salida.log('Ciclo detectado: ' + inicial.ciclo.join(' → '));
    salida.log('Orden corregido: ' + corregido.orden.join(' → '));
    return 0;
  }
  const [origenTexto, destinoTexto, ...opciones] = argumentos;
  if (argumentos.length < 2 || (opciones.length !== 0
    && (opciones[0] !== '--cerradas' || opciones.length < 2))) {
    salida.error('Uso: node src/planificador.js ORIGEN DESTINO [--cerradas CODIGO[,CODIGO] ...] | --mantenimiento');
    return 2;
  }

  const grafo = crearGrafo();
  const origen = convertirCodigo(origenTexto);
  const destino = convertirCodigo(destinoTexto);
  const cerradas = new Set(opciones.slice(1).flatMap(texto => texto.split(',')).map(convertirCodigo));
  if ([origen, destino, ...cerradas].some(codigo => !grafo.tiene(codigo))) {
    salida.error('Código de estación inválido.');
    return 2;
  }
  const ruta = bfs(grafo, origen, destino, cerradas);
  if (!ruta) {
    salida.log('No hay ruta disponible para ese origen, destino y cierre.');
    return 1;
  }
  const nombres = new Map(estaciones.map(({ codigo, nombre }) => [codigo, nombre]));
  const segmentos = ruta.camino.map((codigo, i) => {
    const estacion = `${nombres.get(codigo)} (${codigo})`;
    return i === 0 ? estacion : `--${ruta.lineas[i - 1]}→ ${estacion}`;
  }).join(' ');
  salida.log(segmentos);
  salida.log(`Tramos: ${ruta.tramos} | Transbordos: ${ruta.transbordos}`);
  return 0;
}

if (require.main === module) process.exitCode = ejecutar(process.argv.slice(2));
module.exports = { ejecutar };
