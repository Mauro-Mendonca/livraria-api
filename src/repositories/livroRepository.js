const { Livro } = require('../models');

module.exports = {
  async criar(dados) {
    return await Livro.create(dados);
  },

  async listar() {
    return await Livro.findAll();
  },

  async buscarPorId(id) {
    return await Livro.findByPk(id);
  },

  async atualizar(id, dados) {
    const livro = await Livro.findByPk(id);
    if (!livro) throw new Error('Livro não encontrado');
    return await livro.update(dados);
  },

  async remover(id) {
    const livro = await Livro.findByPk(id);
    if (!livro) throw new Error('Livro não encontrado');
    return await livro.destroy();
  }
};
