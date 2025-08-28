import mongoose from 'mongoose';

const ponenteSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  especialidad: { type: String, required: true },
  bio: { type: String },
  email: { type: String, required: true, unique: true },
});

export default mongoose.model('Ponente', ponenteSchema);
