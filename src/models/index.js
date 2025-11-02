const Sequelize = require('sequelize');
const config = require('../config/config.js')['development'];

const sequelize = new Sequelize(config);

const Livro = require('./livro')(sequelize, Sequelize.DataTypes);


module.exports = {
  sequelize,
  Sequelize,
  Livro
};
