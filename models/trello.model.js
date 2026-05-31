import mongoose from 'mongoose';

const trelloSchema = new mongoose.Schema(
  {
    nombreTablero: {
      type: String,
      required: [true, 'El nombre del tablero es obligatorio'],
      trim: true,
      minlength: [3, 'El nombre del tablero debe tener al menos 3 caracteres']
    },
    equipo: {
      type: String,
      required: [true, 'El equipo encargado es obligatorio'],
      trim: true
    },
    responsable: {
      type: String,
      required: [true, 'El responsable del tablero es obligatorio'],
      trim: true
    },
    categoriaProyecto: {
      type: String,
      required: [true, 'La categoria del proyecto es obligatoria'],
      enum: [
        'Academico',
        'Empresarial',
        'Marketing',
        'Desarrollo Web',
        'Diseno',
        'Investigacion',
        'Personal'
      ]
    },
    listasActivas: {
      type: Number,
      required: [true, 'La cantidad de listas activas es obligatoria'],
      min: [1, 'Debe existir al menos una lista activa']
    },
    tarjetasTotales: {
      type: Number,
      required: [true, 'La cantidad de tarjetas es obligatoria'],
      min: [0, 'La cantidad de tarjetas no puede ser negativa']
    },
    tareasCompletadas: {
      type: Number,
      required: [true, 'La cantidad de tareas completadas es obligatoria'],
      min: [0, 'La cantidad de tareas completadas no puede ser negativa']
    },
    prioridad: {
      type: String,
      required: [true, 'La prioridad es obligatoria'],
      enum: ['Baja', 'Media', 'Alta', 'Urgente']
    },
    estadoProyecto: {
      type: String,
      required: [true, 'El estado del proyecto es obligatorio'],
      enum: ['Pendiente', 'En progreso', 'En revision', 'Completado', 'Archivado'],
      default: 'Pendiente'
    },
    fechaInicio: {
      type: Date,
      required: [true, 'La fecha de inicio es obligatoria']
    },
    fechaEntrega: {
      type: Date,
      required: [true, 'La fecha de entrega es obligatoria']
    },
    descripcion: {
      type: String,
      required: [true, 'La descripcion del tablero es obligatoria'],
      trim: true,
      maxlength: [500, 'La descripcion no puede superar los 500 caracteres']
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const Trello = mongoose.model('Trello', trelloSchema);

export default Trello;
