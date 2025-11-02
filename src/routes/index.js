const express = require('express');
const router = express.Router();
const path = require('path');
const multer = require('multer');

const livroController = require('../controllers/livroController.js');

// Configuração do multer para salvar imagens em public/uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../public/uploads'));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = Date.now() + ext;
    cb(null, name);
  }
});
const upload = multer({ storage });

// Rotas de Livro com suporte a imagem
router.post('/livros', upload.single('imagem'), livroController.criar);
router.put('/livros/:id', upload.single('imagem'), livroController.atualizar);

// Rotas sem imagem
router.get('/livros', livroController.listar);
router.get('/livros/:id', livroController.buscarPorId);
router.delete('/livros/:id', livroController.remover);

module.exports = router;