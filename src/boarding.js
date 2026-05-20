// Emissão de boarding pass

function imprimirBoardingPass(reserva) {
  if (!reserva || !reserva.passageiro) {
    throw new Error('Dados da reserva inválidos.');
  }
  console.log(`Emitindo boarding pass para: ${reserva.passageiro}`);
  console.log(`Voo: ${reserva.voo} | Assento: ${reserva.assento}`);
}

module.exports = { imprimirBoardingPass };
