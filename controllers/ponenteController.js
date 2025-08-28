import Ponente from '../models/Ponente.js';

export const getPonentes = async (req, res) => {
  try {
    const ponentes = await Ponente.find();
    res.json(ponentes);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener ponentes' });
  }
};

export const createPonente = async (req, res) => {
  try {
    const ponente = new Ponente(req.body);
    await ponente.save();
    res.status(201).json(ponente);
  } catch (err) {
    res.status(500).json({ message: 'Error al crear ponente' });
  }
};

export const updatePonente = async (req, res) => {
  try {
    const ponente = await Ponente.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!ponente) return res.status(404).json({ message: 'Ponente no encontrado' });
    res.json(ponente);
  } catch (err) {
    res.status(500).json({ message: 'Error al actualizar ponente' });
  }
};

export const deletePonente = async (req, res) => {
  try {
    const ponente = await Ponente.findByIdAndDelete(req.params.id);
    if (!ponente) return res.status(404).json({ message: 'Ponente no encontrado' });
    res.json({ message: 'Ponente eliminado' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar ponente' });
  }
};
