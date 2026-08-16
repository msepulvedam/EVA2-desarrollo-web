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

## Justificación técnica de las decisiones

**Framework — Express:** Se eligió Express, un microframework de Node.js liviano y muy usado, que permite organizar la aplicación con el patrón MVC (rutas, controladores y modelos) de forma clara. La pauta permitía usar un framework o microframework, y Express entrega el control necesario sin la complejidad de un framework más pesado.

**ORM — Sequelize:** Se utilizó Sequelize como ORM para representar las tablas de la base de datos como modelos en JavaScript (Usuario y Proyecto). Esto evita escribir SQL a mano, reduce errores y hace el código más mantenible, cumpliendo el requisito de trabajar con un ORM.

**Base de datos — MySQL:** Se usó MySQL según lo indicado en la pauta (base `desarrollo_software_1`, usuario `root`). Las credenciales se manejan mediante variables de entorno en un archivo `.env`, de modo que no queden expuestas dentro del código ni se suban al repositorio.

**Autenticación — JWT:** Para la autenticación se usan JSON Web Tokens. Cuando el inicio de sesión es correcto, el servidor genera un token firmado con una clave secreta que el cliente debe enviar en cada petición protegida. Esto permite una autenticación sin estado (stateless), adecuada para una API.

**Algoritmo de hash moderno — argon2 (argon2id):** Para cifrar las contraseñas se eligió argon2, específicamente la variante argon2id, que hoy es el algoritmo de hashing recomendado (ganador de la Password Hashing Competition). Es más resistente a ataques de fuerza bruta y por hardware (GPU) que algoritmos antiguos como MD5 o SHA. La contraseña nunca se guarda en texto plano: solo se almacena su hash, y en el login se comprueba con `argon2.verify`.

**Middleware de autenticación:** Se implementó un middleware que valida el token JWT antes de permitir el acceso a las rutas protegidas (el CRUD de proyectos). Si el token es inválido o no viene, la petición se rechaza con un código 401. Además, el middleware extrae el id del usuario desde el token, lo que permite saber quién realiza cada acción.

**CRUD de proyectos:** Se implementaron las operaciones completas (crear, listar, ver, actualizar y eliminar) sobre el modelo Proyecto, todas protegidas por el middleware. El campo `created_by` se obtiene automáticamente del usuario autenticado, por lo que el sistema registra quién creó cada proyecto.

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
