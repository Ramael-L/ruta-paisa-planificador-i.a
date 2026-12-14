'use strict';

const codigos = Object.freeze([50,30,70,20,40,60,80,10,25,35,45,52,56,65,90,27,29,54,58,59]);
const lineas = Object.freeze({
  A: Object.freeze([10,20,30,35,40,45,50,60,65,70,80,90]),
  B: Object.freeze([50,52,54,56,58,59]),
  K: Object.freeze([30,25,27,29]),
  T: Object.freeze([40,56,65]),
});
const nombres = {
  10: 'Niquía', 20: 'Bello', 30: 'Caribe', 35: 'Universidad', 40: 'Hospital',
  45: 'Parque Berrío', 50: 'San Antonio', 60: 'Exposiciones', 65: 'Industriales',
  70: 'Poblado', 80: 'Itagüí', 90: 'La Estrella', 52: 'Cisneros',
  54: 'Suramericana', 56: 'Estadio', 58: 'Floresta', 59: 'San Javier',
  25: 'Acevedo', 27: 'Andalucía', 29: 'Santo Domingo',
};
const estaciones = Object.freeze(codigos.map(codigo => Object.freeze({ codigo, nombre: nombres[codigo] })));

module.exports = { codigos, lineas, estaciones };
