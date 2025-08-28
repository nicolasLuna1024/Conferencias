import mongoose from 'mongoose';

const conferenciaSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descripcion: { type: String, required: true },
  fecha: { type: Date, required: true },
  lugar: { type: String, required: true },
  organizadorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
});

export default mongoose.model('Conferencia', conferenciaSchema);
