// Aca configuramos la conexion a la base de datos usando Sequelize (el ORM).
// Los datos de la BD los sacamos del archivo .env asi no quedan escritos en el codigo.
require('dotenv').config();
const { Sequelize } = require('sequelize');

// Creamos la instancia de Sequelize con los datos que estan en el .env
const sequelize = new Sequelize(
  process.env.DB_NAME,      // nombre de la base de datos
  process.env.DB_USER,      // usuario de la BD
  process.env.DB_PASSWORD,  // clave de la BD
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',  // le decimos que trabaje con MySQL
    logging: false     // false para que no imprima todos los SQL en la consola
  }
);

module.exports = sequelize;
