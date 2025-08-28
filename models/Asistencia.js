import mongoose from 'mongoose';

const asistenciaSchema = new mongoose.Schema({
  usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  conferenciaId: { type: mongoose.Schema.Types.ObjectId, ref: 'Conferencia', required: true },
  fechaRegistro: { type: Date, default: Date.now },
});

export default mongoose.model('Asistencia', asistenciaSchema);
