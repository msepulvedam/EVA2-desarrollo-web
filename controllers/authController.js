// Controlador de Autenticacion.
// Se encarga del registro (cifrando la clave con argon2) y del login (entregando un JWT).
const argon2 = require('argon2');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/usuario');

// REGISTRO DE USUARIO
// Recibe nombre, correo y clave. Cifra la clave y guarda el usuario en la BD.
async function registro(req, res) {
  try {
    const { nombre, correo, clave } = req.body;

    // Validacion simple: que no vengan campos vacios
    if (!nombre || !correo || !clave) {
      return res.status(400).json({ mensaje: 'Faltan datos por completar' });
    }

    // Revisamos que el correo no este registrado (es el identificador unico)
    const existe = await Usuario.findOne({ where: { correo: correo } });
    if (existe) {
      return res.status(400).json({ mensaje: 'El correo ya esta registrado' });
    }

    // Aca ciframos la clave con argon2 (por defecto usa argon2id, el moderno)
    const claveCifrada = await argon2.hash(clave);

    // Guardamos el usuario con la clave YA cifrada, nunca en texto plano
    const nuevoUsuario = await Usuario.create({
      nombre: nombre,
      correo: correo,
      clave: claveCifrada
    });

    // Respondemos sin devolver la clave
    return res.status(201).json({
      mensaje: 'Usuario registrado correctamente',
      usuario: {
        id: nuevoUsuario.id,
        nombre: nuevoUsuario.nombre,
        correo: nuevoUsuario.correo
      }
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ mensaje: 'Error en el servidor' });
  }
}

// INICIO DE SESION
// Recibe correo y clave. Verifica la clave y devuelve un JWT si es correcta.
async function login(req, res) {
  try {
    const { correo, clave } = req.body;

    if (!correo || !clave) {
      return res.status(400).json({ mensaje: 'Faltan datos por completar' });
    }

    // Buscamos el usuario por su correo
    const usuario = await Usuario.findOne({ where: { correo: correo } });
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Correo o clave incorrectos' });
    }

    // Comparamos la clave que llego con el hash guardado en la BD
    const claveValida = await argon2.verify(usuario.clave, clave);
    if (!claveValida) {
      return res.status(401).json({ mensaje: 'Correo o clave incorrectos' });
    }

    // Si la clave es correcta, generamos el token JWT
    const token = jwt.sign(
      { id: usuario.id, correo: usuario.correo }, // datos que guardamos dentro del token
      process.env.JWT_SECRET,                     // clave secreta para firmarlo (del .env)
      { expiresIn: '2h' }                         // el token vence en 2 horas
    );

    return res.status(200).json({
      mensaje: 'Inicio de sesion correcto',
      token: token
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ mensaje: 'Error en el servidor' });
  }
}

module.exports = { registro, login };
