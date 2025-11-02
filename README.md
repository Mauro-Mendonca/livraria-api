# 💳 LIVRARIA-API

Sistema backend para gestão de livros. Desenvolvido com Node.js, Express e SQLite e com documentação via Swagger. Esse projeto
foi desenvolvido como desafio do curso de Dev Foundations da Fiap.

## 📦 Funcionalidades

- Cadastro, listagem, atualização e exclusão de **livros**
- API RESTful documentada com Swagger

## 🖥️ Interface Web

Desenvolvida separadamente.

## 🚀 Como rodar o projeto

```bash
# Clone o repositório
git clone https://github.com/Mauro-Mendonca/LIVRARIA-API.git

# Instale as dependências
npm install

# Inicie o servidor
npm start

O banco de dados SQLite será criado automaticamente como database.sqlite.

🔗 Endpoints principais
POST /livros – Cadastrar livro

GET /livros – Listar livros

GET /livros/:id – Buscar livro por ID

PUT /livros/:id – Atualizar livro

DELETE /livros/:id – Remover livro


📚 Documentação da API
Acesse a documentação interativa via Swagger:
http://localhost:3000/api-docs

🛠️ Tecnologias Utilizadas
Node.js

Express

Sequelize (ORM)

SQLite

Swagger (OpenAPI 3.0)

LIVRARIA-API/
├── public/uploads        # Imagens das capas dos livros
├── src/
│   ├── config/           # Configuração do banco
│   ├── controllers/      # Lógica dos endpoints
│   ├── docs/             # Swagger
│   ├── models/           # Modelos Sequelize
│   ├── repositories/     # Acesso ao banco
│   ├── routes/           # Rotas da API
│   └── services/         # Regras de negócio
├── app.js                # Inicialização do servidor
├── database.sqlite       # Banco de dados
├── package.json
└── README.md

🤝 Contribuições
Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou enviar pull requests.

📄 Licença
Este projeto está sob a licença MIT.

