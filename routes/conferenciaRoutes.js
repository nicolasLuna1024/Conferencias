import express from 'express';
import { getConferencias, createConferencia, updateConferencia, deleteConferencia } from '../controllers/conferenciaController.js';
import { authenticate, authorizeRoles } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', authenticate, getConferencias);
router.post('/', authenticate, authorizeRoles('organizador', 'admin'), createConferencia);
router.put('/:id', authenticate, authorizeRoles('organizador', 'admin'), updateConferencia);
router.delete('/:id', authenticate, authorizeRoles('organizador', 'admin'), deleteConferencia);

export default router;
