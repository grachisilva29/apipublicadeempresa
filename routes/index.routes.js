import { Router } from 'express';
import trelloRoutes from './trello.routes.js';

const router = Router();

router.get('/', (req, res) => {
  res.json({
    ok: true,
    mensaje: 'API publica de empresas funcionando correctamente',
    proyecto: 'CRUD Trello - Tableros colaborativos'
  });
});

router.use('/trello', trelloRoutes);

export default router;
