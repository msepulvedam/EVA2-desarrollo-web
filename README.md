# Sistema de Gestión de Proyectos - Tech Solutions

Aplicación web para la gestión de proyectos, desarrollada como Evaluación de la Unidad 2 del ramo **Desarrollo de Software Web I**.

Permite registrar usuarios (con la clave cifrada), iniciar sesión mediante un token JWT y administrar proyectos (crear, listar, editar y eliminar) protegidos por autenticación.

## Tecnologías utilizadas

- **Node.js** con **Express** (microframework)
- **Sequelize** como ORM
- **MySQL** como base de datos
- **argon2** para el cifrado de las claves
- **JWT (jsonwebtoken)** para la autenticación
- **EJS** para las vistas

## Requisitos previos

- Node.js instalado
- MySQL corriendo (por ejemplo, con XAMPP)

## Instalación

1. Descargar el proyecto y entrar a la carpeta.
2. Instalar las dependencias:
   ```
   npm install
   ```
3. Crear el archivo `.env` a partir de `.env.example` y ajustar los datos de la base de datos.
4. Levantar el servidor:
   ```
   npm start
   ```

La aplicación crea la base de datos y las tablas automáticamente, y carga algunos datos de ejemplo la primera vez.

## Variables de entorno (.env)

```
DB_NAME=desarrollo_software_1
DB_USER=root
DB_PASSWORD=
DB_HOST=localhost
JWT_SECRET=mi_clave_super_secreta_2025
PORT=3000
```

## Usuario de ejemplo

Al iniciar por primera vez se crea este usuario:

- Correo: `admin@techsolutions.cl`
- Clave: `admin123`

## Vistas

- `http://localhost:3000/login` - Inicio de sesión
- `http://localhost:3000/registro` - Registro de usuario

## Endpoints de la API

### Autenticación
- `POST /api/registro` - Registrar un usuario
- `POST /api/login` - Iniciar sesión (devuelve el token)
- `GET /api/perfil` - Ruta protegida de prueba (requiere token)

### Proyectos (requieren token en el header Authorization: Bearer <token>)
- `POST /api/proyectos` - Crear un proyecto
- `GET /api/proyectos` - Listar todos los proyectos
- `GET /api/proyectos/:id` - Ver un proyecto
- `PUT /api/proyectos/:id` - Actualizar un proyecto
- `DELETE /api/proyectos/:id` - Eliminar un proyecto

## Estructura del proyecto

```
gestion-proyectos/
├── config/         Conexión a la base de datos
├── controllers/    Lógica de autenticación y proyectos
├── middleware/     Validación del token JWT
├── models/         Modelos Usuario y Proyecto
├── routes/         Rutas de la API
├── views/          Vistas EJS (login y registro)
└── server.js       Punto de entrada
```
