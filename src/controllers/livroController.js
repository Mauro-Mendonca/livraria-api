const livroService = require('../services/livroService.js');

module.exports = {
  async criar(req, res) {
    try {
      const dados = req.body;
      if (req.file) {
        dados.imagem = `/uploads/${req.file.filename}`;
      }
      const livro = await livroService.criar(dados);
      res.status(201).json(livro);
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  },

  async listar(req, res) {
    const livros = await livroService.listar();
    res.json(livros);
  },

  async buscarPorId(req, res) {
    const livro = await livroService.buscarPorId(req.params.id);
    if (!livro) return res.status(404).json({ erro: 'Livro não encontrado' });
    res.json(livro);
  },

  async atualizar(req, res) {
    try {
      const dados = req.body;
      if (req.file) {
        dados.imagem = `/uploads/${req.file.filename}`;
      }
      const livro = await livroService.atualizar(req.params.id, dados);
      res.json(livro);
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  },

  async remover(req, res) {
    await livroService.remover(req.params.id);
    res.status(204).send();
  }
};