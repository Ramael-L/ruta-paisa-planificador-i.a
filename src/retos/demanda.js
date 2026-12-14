'use strict';

const { codigos } = require('../dominio/red');
const porMinuto = [120, 135, 150, 180, 210, 260, 310, 340, 330, 300,
  280, 250, 240, 260, 290, 320, 350, 360, 310, 270];

function horaPico(datos, k) {
  if (!Number.isInteger(k) || k < 1 || k > datos.length) return null;
  let suma = 0;
  for (let i = 0; i < k; i++) suma += datos[i];
  let mejor = suma;
  let inicio = 0;
  for (let i = k; i < datos.length; i++) {
    suma += datos[i] - datos[i - k];
    if (suma > mejor) {
      mejor = suma;
      inicio = i - k + 1;
    }
  }
  return { inicio, total: mejor };
}

function estacionesMasUsadas(registros, k = 5) {
  if (!Number.isInteger(k) || k < 0) throw new RangeError('Cantidad inválida');
  const conteos = new Map();
  for (const { estacion } of registros) conteos.set(estacion, (conteos.get(estacion) ?? 0) + 1);
  return [...conteos].sort(([a, totalA], [b, totalB]) => totalB - totalA || a - b)
    .slice(0, k).map(([estacion, total]) => ({ estacion, total }));
}

function generarValidaciones(cantidad = 50000, semilla = 42) {
  if (!Number.isSafeInteger(cantidad) || cantidad < 0) throw new RangeError('Cantidad inválida');
  let estado = semilla >>> 0;
  function azar() {
    estado = (Math.imul(1664525, estado) + 1013904223) >>> 0;
    return estado / 2 ** 32;
  }
  return Array.from({ length: cantidad }, (_, i) => {
    const minuto = Math.floor(azar() * 60);
    return {
      tarjeta: `T-${i % 19000}`,
      estacion: codigos[Math.floor(azar() * codigos.length)],
      hora: `07:${String(minuto).padStart(2, '0')}`,
      monto: 3000,
    };
  });
}

if (require.main === module) {
  const pico = horaPico(porMinuto, 5);
  console.log(`Hora pico: 06:${String(pico.inicio).padStart(2, '0')} | ${pico.total}`);
  console.table(estacionesMasUsadas(generarValidaciones()));
}

module.exports = { porMinuto, horaPico, estacionesMasUsadas, generarValidaciones };
