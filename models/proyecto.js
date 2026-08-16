// Modelo Proyecto -> representa la tabla "proyectos".
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Usuario = require('./usuario');

const Proyecto = sequelize.define('Proyecto', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  fecha_inicio: {
    type: DataTypes.DATEONLY,   // solo la fecha (sin la hora)
    allowNull: false
  },
  estado: {
    type: DataTypes.STRING,
    allowNull: false
  },
  responsable: {
    type: DataTypes.STRING,
    allowNull: false
  },
  monto: {
    type: DataTypes.DECIMAL(10, 2),   // monto en plata, con 2 decimales
    allowNull: false
  },
  created_by: {
    type: DataTypes.INTEGER,   // guarda el id del usuario que creo el proyecto
    allowNull: false
  }
}, {
  tableName: 'proyectos',
  timestamps: false
});

// Relacion: cada proyecto pertenece a un usuario (el que lo creo).
// Con esto Sequelize crea la llave foranea created_by -> usuarios.id
Proyecto.belongsTo(Usuario, { foreignKey: 'created_by' });

module.exports = Proyecto;
