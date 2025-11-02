module.exports = {
  openapi: '3.0.0',
  info: {
    title: 'Livraria API',
    description: 'API REST para gerenciamento de livros em uma livraria.',
    version: '1.0.0'
  },
  servers: [
    {
      url: 'http://localhost:3000/api',
      description: 'Servidor local'
    }
  ],
  paths: {
    '/livros': {
      get: {
        summary: 'Listar todos os livros',
        tags: ['Livros'],
        responses: {
          200: {
            description: 'Lista de livros retornada com sucesso',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Livro' }
                }
              }
            }
          }
        }
      },
      post: {
        summary: 'Criar um novo livro',
        tags: ['Livros'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Livro' }
            }
          }
        },
        responses: {
          201: {
            description: 'Livro criado com sucesso',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Livro' }
              }
            }
          },
          400: {
            description: 'Erro na criação do livro'
          }
        }
      }
    },
    '/livros/{id}': {
      get: {
        summary: 'Buscar livro por ID',
        tags: ['Livros'],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' }
          }
        ],
        responses: {
          200: {
            description: 'Livro encontrado',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Livro' }
              }
            }
          },
          404: {
            description: 'Livro não encontrado'
          }
        }
      },
      put: {
        summary: 'Atualizar livro por ID',
        tags: ['Livros'],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' }
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Livro' }
            }
          }
        },
        responses: {
          200: {
            description: 'Livro atualizado com sucesso',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Livro' }
              }
            }
          },
          404: {
            description: 'Livro não encontrado'
          }
        }
      },
      delete: {
        summary: 'Remover livro por ID',
        tags: ['Livros'],
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'integer' }
          }
        ],
        responses: {
          204: {
            description: 'Livro removido com sucesso'
          },
          404: {
            description: 'Livro não encontrado'
          }
        }
      }
    }
  },
  components: {
    schemas: {
      Livro: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            example: 1
          },
          titulo: {
            type: 'string',
            example: 'O Enigma da Serra'
          },
          autor: {
            type: 'string',
            example: 'Lúcia Andrade'
          },
          editora: {
            type: 'string',
            example: 'Editora Horizonte'
          },
          ano_publicacao: {
            type: 'integer',
            example: 2022
          },
          genero: {
            type: 'string',
            example: 'Suspense'
          },
          imagem: {
            type: 'string',
            example: 'oenigmadaserra.jpg'
          },
          numero_paginas: {
            type: 'integer',
            example: 312
          },
          valor: {
            type: 'number',
            format: 'float',
            example: 49.90
          }
        },
        required: ['titulo']
      }
    }
  }
};

