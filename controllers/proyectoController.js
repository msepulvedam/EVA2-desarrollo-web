// Controlador de Proyectos: maneja el CRUD (crear, listar, ver, actualizar, eliminar).
const Proyecto = require('../models/proyecto');

// CREAR un proyecto nuevo
async function crear(req, res) {
  try {
    const { nombre, fecha_inicio, estado, responsable, monto } = req.body;

    if (!nombre || !fecha_inicio || !estado || !responsable || !monto) {
      return res.status(400).json({ mensaje: 'Faltan datos del proyecto' });
    }

    const proyecto = await Proyecto.create({
      nombre: nombre,
      fecha_inicio: fecha_inicio,
      estado: estado,
      responsable: responsable,
      monto: monto,
      created_by: req.usuario.id // el id lo saca el middleware desde el token
    });

    return res.status(201).json({ mensaje: 'Proyecto creado', proyecto: proyecto });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ mensaje: 'Error en el servidor' });
  }
}

// LISTAR todos los proyectos
async function listar(req, res) {
  try {
    const proyectos = await Proyecto.findAll();
    return res.status(200).json(proyectos);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ mensaje: 'Error en el servidor' });
  }
}

// OBTENER un proyecto por su id
async function obtener(req, res) {
  try {
    const proyecto = await Proyecto.findByPk(req.params.id);
    if (!proyecto) {
      return res.status(404).json({ mensaje: 'Proyecto no encontrado' });
    }
    return res.status(200).json(proyecto);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ mensaje: 'Error en el servidor' });
  }
}

// ACTUALIZAR un proyecto
async function actualizar(req, res) {
  try {
    const proyecto = await Proyecto.findByPk(req.params.id);
    if (!proyecto) {
      return res.status(404).json({ mensaje: 'Proyecto no encontrado' });
    }

    const { nombre, fecha_inicio, estado, responsable, monto } = req.body;

    // si un campo no viene, dejamos el valor que ya tenia
    proyecto.nombre = nombre || proyecto.nombre;
    proyecto.fecha_inicio = fecha_inicio || proyecto.fecha_inicio;
    proyecto.estado = estado || proyecto.estado;
    proyecto.responsable = responsable || proyecto.responsable;
    proyecto.monto = monto || proyecto.monto;

    await proyecto.save();

    return res.status(200).json({ mensaje: 'Proyecto actualizado', proyecto: proyecto });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ mensaje: 'Error en el servidor' });
  }
}

// ELIMINAR un proyecto
async function eliminar(req, res) {
  try {
    const proyecto = await Proyecto.findByPk(req.params.id);
    if (!proyecto) {
      return res.status(404).json({ mensaje: 'Proyecto no encontrado' });
    }
    await proyecto.destroy();
    return res.status(200).json({ mensaje: 'Proyecto eliminado' });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ mensaje: 'Error en el servidor' });
  }
}

module.exports = { crear, listar, obtener, actualizar, eliminar };
