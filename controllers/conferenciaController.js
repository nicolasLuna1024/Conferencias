import Conferencia from '../models/Conferencia.js';

export const getConferencias = async (req, res) => {
  try {
    const conferencias = await Conferencia.find();
    res.json(conferencias);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener conferencias' });
  }
};

export const createConferencia = async (req, res) => {
  try {
    const conferencia = new Conferencia({ ...req.body, organizadorId: req.user.id });
    await conferencia.save();
    res.status(201).json(conferencia);
  } catch (err) {
    res.status(500).json({ message: 'Error al crear conferencia' });
  }
};

export const updateConferencia = async (req, res) => {
  try {
    const conferencia = await Conferencia.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!conferencia) return res.status(404).json({ message: 'Conferencia no encontrada' });
    res.json(conferencia);
  } catch (err) {
    res.status(500).json({ message: 'Error al actualizar conferencia' });
  }
};

export const deleteConferencia = async (req, res) => {
  try {
    const conferencia = await Conferencia.findByIdAndDelete(req.params.id);
    if (!conferencia) return res.status(404).json({ message: 'Conferencia no encontrada' });
    res.json({ message: 'Conferencia eliminada' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar conferencia' });
  }
};
