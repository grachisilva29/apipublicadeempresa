import { Router } from 'express';
import {
  crearTrello,
  obtenerTrellos,
  obtenerTrelloPorId,
  actualizarTrello,
  eliminarTrello
} from '../controllers/trello.controllers.js';

const router = Router();

router.post('/', crearTrello);
router.get('/', obtenerTrellos);
router.get('/:id', obtenerTrelloPorId);
router.put('/:id', actualizarTrello);
router.delete('/:id', eliminarTrello);

export default router;
