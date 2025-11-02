require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const { sequelize } = require('./src/models');
const routes = require('./src/routes');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./src/docs/swagger');

// Habilita CORS antes das rotas
app.use(cors());

// Parser JSON
app.use(express.json());

//Middleware para para processar FormData
const multer = require('multer');

// Rotas e docs
app.use('/api', routes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Servir arquivos estáticos (public e uploads)
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'public', 'uploads')));

// Sincroniza banco e inicia servidor
const PORT = process.env.PORT || 3000;
sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
});