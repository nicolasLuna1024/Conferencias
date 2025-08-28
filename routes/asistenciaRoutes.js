import express from 'express';
import { getAsistencias, createAsistencia, updateAsistencia, deleteAsistencia } from '../controllers/asistenciaController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', authenticate, getAsistencias);
router.post('/', authenticate, createAsistencia);
router.put('/:id', authenticate, updateAsistencia);
router.delete('/:id', authenticate, deleteAsistencia);

export default router;
