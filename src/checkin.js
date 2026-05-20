// Módulo de check-in — leitura e validação de reserva

const DOCUMENTOS_VALIDOS = ['CPF', 'PASSAPORTE', 'RG'];

function lerReserva(codigo) {
  if (!codigo || typeof codigo !== 'string' || codigo.trim().length === 0) {
    throw new Error('Código de reserva inválido.');
  }
  const codigoNormalizado = codigo.trim().toUpperCase();
  console.log(`Buscando reserva: ${codigoNormalizado}`);
  return { codigo: codigoNormalizado, status: 'encontrada' };
}

function validarDocumento(tipo, numero) {
  if (!DOCUMENTOS_VALIDOS.includes(tipo.toUpperCase())) {
    throw new Error(`Tipo de documento não aceito: ${tipo}`);
  }
  if (!numero || numero.trim().length === 0) {
    throw new Error('Número do documento não pode ser vazio.');
  }
  return true;
}

module.exports = { lerReserva, validarDocumento };
