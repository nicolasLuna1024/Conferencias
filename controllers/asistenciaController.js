import Asistencia from '../models/Asistencia.js';

export const getAsistencias = async (req, res) => {
  try {
    const asistencias = await Asistencia.find();
    res.json(asistencias);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener asistencias' });
  }
};

export const createAsistencia = async (req, res) => {
  try {
    const asistencia = new Asistencia({ ...req.body, usuarioId: req.user.id });
    await asistencia.save();
    res.status(201).json(asistencia);
  } catch (err) {
    res.status(500).json({ message: 'Error al registrar asistencia' });
  }
};

export const updateAsistencia = async (req, res) => {
  try {
    const asistencia = await Asistencia.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!asistencia) return res.status(404).json({ message: 'Asistencia no encontrada' });
    res.json(asistencia);
  } catch (err) {
    res.status(500).json({ message: 'Error al actualizar asistencia' });
  }
};

export const deleteAsistencia = async (req, res) => {
  try {
    const asistencia = await Asistencia.findByIdAndDelete(req.params.id);
    if (!asistencia) return res.status(404).json({ message: 'Asistencia no encontrada' });
    res.json({ message: 'Asistencia eliminada' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar asistencia' });
  }
};
