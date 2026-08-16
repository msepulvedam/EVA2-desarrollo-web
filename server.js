// Punto de entrada de la aplicacion.
// Configura Express, las vistas, las rutas, crea la BD y carga datos de ejemplo.
require('dotenv').config();
const express = require('express');
const path = require('path');
const mysql = require('mysql2/promise');
const argon2 = require('argon2');
const sequelize = require('./config/database');

// Importamos los modelos para que Sequelize los registre y cree sus tablas
const Usuario = require('./models/usuario');
const Proyecto = require('./models/proyecto');

const app = express();

// Middlewares para leer JSON y formularios
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Motor de vistas EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Rutas de la API
const authRoutes = require('./routes/authRoutes');
const proyectoRoutes = require('./routes/proyectoRoutes');
app.use('/api', authRoutes);
app.use('/api/proyectos', proyectoRoutes);

// Rutas de las vistas (en la raiz)
app.get('/', function (req, res) { res.redirect('/login'); });
app.get('/login', function (req, res) { res.render('login'); });
app.get('/registro', function (req, res) { res.render('registro'); });

// Crea la base de datos si todavia no existe (asi no hay que crearla a mano)
async function crearBaseSiNoExiste() {
  const conexion = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
  });
  await conexion.query('CREATE DATABASE IF NOT EXISTS ' + process.env.DB_NAME);
  await conexion.end();
}

// Carga datos estaticos de ejemplo la primera vez (si las tablas estan vacias)
async function cargarDatosIniciales() {
  const totalUsuarios = await Usuario.count();
  if (totalUsuarios === 0) {
    const claveCifrada = await argon2.hash('admin123');
    const admin = await Usuario.create({
      nombre: 'Administrador Demo',
      correo: 'admin@techsolutions.cl',
      clave: claveCifrada
    });

    // proyectos de ejemplo
    await Proyecto.create({ nombre: 'Sistema de Inventario', fecha_inicio: '2025-03-01', estado: 'En curso', responsable: 'Juan Perez', monto: 1500000, created_by: admin.id });
    await Proyecto.create({ nombre: 'App Movil de Ventas', fecha_inicio: '2025-05-15', estado: 'Planificado', responsable: 'Maria Soto', monto: 2300000, created_by: admin.id });
    await Proyecto.create({ nombre: 'Migracion a la Nube', fecha_inicio: '2025-01-10', estado: 'Finalizado', responsable: 'Pedro Rojas', monto: 4000000, created_by: admin.id });

    console.log('Datos de ejemplo cargados (usuario demo y 3 proyectos)');
  }
}

// Arranque: crear BD -> sincronizar modelos -> cargar datos de ejemplo
async function iniciar() {
  try {
    await crearBaseSiNoExiste();
    await sequelize.sync();
    await cargarDatosIniciales();
    console.log('Base de datos conectada y tablas creadas correctamente');
  } catch (error) {
    console.log('Error al conectar con la base de datos:');
    console.log(error.message);
  }
}

iniciar();

// Levantamos el servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, function () {
  console.log('Servidor corriendo en http://localhost:' + PORT);
});
