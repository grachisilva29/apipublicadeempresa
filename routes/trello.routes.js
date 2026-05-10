import { Router } from 'express';
import {
  getAllTrelloCompanies,
  getTrelloCompanyById,
  postTrelloCompany,
  putTrelloCompany,
  deleteTrelloCompany,
  getTrelloCompaniesByCountry
} from '../controllers/trello.controllers.js';

const router = Router();

router.get('/', getAllTrelloCompanies);
router.post('/', postTrelloCompany);
router.get('/pais/:pais', getTrelloCompaniesByCountry);
router.get('/:id', getTrelloCompanyById);
router.put('/:id', putTrelloCompany);
router.delete('/:id', deleteTrelloCompany);

export default router;
