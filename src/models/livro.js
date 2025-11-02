module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Livro', {
    titulo: DataTypes.STRING,
    autor: DataTypes.STRING,
    editora: DataTypes.STRING,
    ano_publicacao: DataTypes.INTEGER,
    genero: DataTypes.STRING,
    imagem: DataTypes.STRING,
    numero_paginas: DataTypes.INTEGER,
    valor: DataTypes.FLOAT
  }, {
    tableName: 'livros',     // garante que o nome da tabela seja exatamente 'livros'
    timestamps: false        // desativa createdAt e updatedAt
  });
};

