import mongoose from 'mongoose';
import Trello from '../models/trello.model.js';

const getAllTrelloCompanies = async (req, res) => {
  try {
    const registros = await Trello.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: registros.length,
      data: registros
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error al obtener los registros de Trello'
    });
  }
};

const getTrelloCompanyById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID invalido'
      });
    }

    const registro = await Trello.findById(id);

    if (!registro) {
      return res.status(404).json({
        success: false,
        message: 'Registro de Trello no encontrado'
      });
    }

    return res.status(200).json({
      success: true,
      data: registro
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error al obtener el registro de Trello'
    });
  }
};

const postTrelloCompany = async (req, res) => {
  try {
    const nuevoRegistro = new Trello(req.body);
    const registroGuardado = await nuevoRegistro.save();

    return res.status(201).json({
      success: true,
      message: 'Registro de Trello creado correctamente',
      data: registroGuardado
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Error de validacion',
        errors: Object.values(error.errors).map((err) => err.message)
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Error al crear el registro de Trello'
    });
  }
};

const putTrelloCompany = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID invalido'
      });
    }

    const registroActualizado = await Trello.findByIdAndUpdate(id, req.body, {
      returnDocument: 'after',
      runValidators: true
    });

    if (!registroActualizado) {
      return res.status(404).json({
        success: false,
        message: 'Registro de Trello no encontrado'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Registro de Trello actualizado correctamente',
      data: registroActualizado
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Error de validacion',
        errors: Object.values(error.errors).map((err) => err.message)
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Error al actualizar el registro de Trello'
    });
  }
};

const deleteTrelloCompany = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID invalido'
      });
    }

    const registroEliminado = await Trello.findByIdAndDelete(id);

    if (!registroEliminado) {
      return res.status(404).json({
        success: false,
        message: 'Registro de Trello no encontrado'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Registro de Trello eliminado correctamente',
      data: registroEliminado
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error al eliminar el registro de Trello'
    });
  }
};

const getTrelloCompaniesByCountry = async (req, res) => {
  try {
    const { pais } = req.params;

    const registros = await Trello.find({
      pais: { $regex: pais, $options: 'i' }
    });

    return res.status(200).json({
      success: true,
      count: registros.length,
      data: registros
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error al filtrar registros de Trello por pais'
    });
  }
};

export {
  getAllTrelloCompanies,
  getTrelloCompanyById,
  postTrelloCompany,
  putTrelloCompany,
  deleteTrelloCompany,
  getTrelloCompaniesByCountry
};
