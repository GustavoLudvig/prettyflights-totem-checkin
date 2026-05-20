// Seleção e confirmação de assento

const CLASSES = ['economica', 'executiva', 'primeira'];

function selecionarAssento(voo, assento) {
  if (!voo || !assento) {
    throw new Error('Voo e assento são obrigatórios.');
  }
  console.log(`Assento ${assento} selecionado para o voo ${voo}.`);
  return { voo, assento, confirmado: true };
}

function listarAssentosDisponiveis(classe) {
  if (!CLASSES.includes(classe)) {
    throw new Error(`Classe inválida: ${classe}`);
  }
  console.log(`Buscando assentos disponíveis na classe ${classe}...`);
  return [];
}

module.exports = { selecionarAssento, listarAssentosDisponiveis };
