import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import conferenciaRoutes from './routes/conferenciaRoutes.js';
import ponenteRoutes from './routes/ponenteRoutes.js';
import asistenciaRoutes from './routes/asistenciaRoutes.js';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/conferencias', conferenciaRoutes);
app.use('/api/ponentes', ponenteRoutes);
app.use('/api/asistencias', asistenciaRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
