import Trello from '../models/trello.model.js';

export const crearTrello = async (req, res) => {
  try {
    const nuevoTablero = await Trello.create(req.body);

    return res.status(201).json({
      ok: true,
      mensaje: 'Tablero de Trello creado correctamente',
      data: nuevoTablero
    });
  } catch (error) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Error al crear el tablero de Trello',
      error: error.message
    });
  }
};

export const obtenerTrellos = async (req, res) => {
  try {
    const tableros = await Trello.find().sort({ createdAt: -1 });

    return res.status(200).json({
      ok: true,
      cantidad: tableros.length,
      data: tableros
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: 'Error al obtener los tableros de Trello',
      error: error.message
    });
  }
};

export const obtenerTrelloPorId = async (req, res) => {
  try {
    const tablero = await Trello.findById(req.params.id);

    if (!tablero) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Tablero de Trello no encontrado'
      });
    }

    return res.status(200).json({
      ok: true,
      data: tablero
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: 'Error al buscar el tablero de Trello',
      error: error.message
    });
  }
};

export const actualizarTrello = async (req, res) => {
  try {
    const tableroActualizado = await Trello.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!tableroActualizado) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Tablero de Trello no encontrado para actualizar'
      });
    }

    return res.status(200).json({
      ok: true,
      mensaje: 'Tablero de Trello actualizado correctamente',
      data: tableroActualizado
    });
  } catch (error) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Error al actualizar el tablero de Trello',
      error: error.message
    });
  }
};

export const eliminarTrello = async (req, res) => {
  try {
    const tableroEliminado = await Trello.findByIdAndDelete(req.params.id);

    if (!tableroEliminado) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Tablero de Trello no encontrado para eliminar'
      });
    }

    return res.status(200).json({
      ok: true,
      mensaje: 'Tablero de Trello eliminado correctamente',
      data: tableroEliminado
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      mensaje: 'Error al eliminar el tablero de Trello',
      error: error.message
    });
  }
};
