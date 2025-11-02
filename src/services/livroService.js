const livroRepository = require('../repositories/livroRepository.js');

module.exports = {
  async criar(dados) {
    return await livroRepository.criar(dados);
  },

  async listar() {
    return await livroRepository.listar();
  },

  async buscarPorId(id) {
    return await livroRepository.buscarPorId(id);
  },

  async atualizar(id, dados) {
    return await livroRepository.atualizar(id, dados);
  },

  async remover(id) {
    return await livroRepository.remover(id);
  }
};
