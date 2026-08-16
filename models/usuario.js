// Modelo Usuario -> representa la tabla "usuarios" en la base de datos.
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Usuario = sequelize.define('Usuario', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  correo: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true   // el correo es el identificador unico, no se puede repetir
  },
  clave: {
    type: DataTypes.STRING,   // aca se guarda la clave YA cifrada con argon2, nunca en texto plano
    allowNull: false
  }
}, {
  tableName: 'usuarios',
  timestamps: false
});

module.exports = Usuario;
