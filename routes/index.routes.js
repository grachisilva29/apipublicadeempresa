import { Router } from 'express';
import trelloRoutes from './trello.routes.js';

const indexRoutes = Router();

indexRoutes.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API Trello Backend funcionando correctamente',
    endpoints: {
      trello: '/api/trello'
    }
  });
});

indexRoutes.use('/trello', trelloRoutes);

export default indexRoutes;
