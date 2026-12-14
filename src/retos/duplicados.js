'use strict';

const filas = [
  ['T-101', 50, '07:02'], ['T-205', 30, '07:02'], ['T-101', 50, '07:02'],
  ['T-330', 56, '07:05'], ['T-205', 30, '07:09'], ['T-412', 10, '07:10'],
  ['T-330', 56, '07:05'], ['T-101', 60, '07:31'],
];
const validaciones = filas.map(([tarjeta, estacion, hora]) => ({ tarjeta, estacion, hora, monto: 3000 }));

function detectarDuplicados(registros) {
  const vistas = new Set();
  const duplicados = [];
  let montoACorregir = 0;
  for (const registro of registros) {
    const clave = `${registro.tarjeta}|${registro.estacion}|${registro.hora}`;
    if (vistas.has(clave)) {
      duplicados.push(registro);
      montoACorregir += registro.monto;
    } else {
      vistas.add(clave);
    }
  }
  return { duplicados, montoACorregir };
}

if (require.main === module) console.log(detectarDuplicados(validaciones));
module.exports = { detectarDuplicados, validaciones };
