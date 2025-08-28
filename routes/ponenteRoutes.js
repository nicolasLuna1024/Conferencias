import express from 'express';
import { getPonentes, createPonente, updatePonente, deletePonente } from '../controllers/ponenteController.js';
import { authenticate, authorizeRoles } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', authenticate, getPonentes);
router.post('/', authenticate, authorizeRoles('organizador', 'admin'), createPonente);
router.put('/:id', authenticate, authorizeRoles('organizador', 'admin'), updatePonente);
router.delete('/:id', authenticate, authorizeRoles('organizador', 'admin'), deletePonente);

export default router;
