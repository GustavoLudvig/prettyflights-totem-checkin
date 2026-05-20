// Módulo principal do Totem de Check-in — PrettyFlights

const { lerReserva } = require('./checkin');
const { imprimirBoardingPass } = require('./boarding');

async function iniciarTotem() {
  console.log('PrettyFlights — Totem de Check-in iniciado.');
  console.log('Aguardando interação do passageiro...');
}

module.exports = { iniciarTotem };
