
const Step = require('../models/stepmodel');
const Recipe = require('../models/recipemodel');
const { validationResult } = require('express-validator');

const StepController = {
  async get(req, res) {
    try {
      const steps = await Step.findAll({
        where: req.query,
        include: [Recipe]
      });
      res.status(200).send(steps);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener los pasos', error });
    }
  },

  async getById(req, res) {
    try {
      const step = await Step.findByPk(req.params.id, {
        include: [Recipe]
      });
      if (!step) {
        return res.status(404).send({ message: 'Paso no encontrado' });
      }
      res.status(200).send(step);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener el paso', error });
    }
  },

  async create(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const step = await Step.create(req.body);
      res.status(201).send(step);
    } catch (error) {
      res.status(500).send({ message: 'Error al crear el paso', error });
    }
  },

  async update(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const updated = await Step.update(req.body, {
        where: { stepId: req.params.id }
      });
      if (updated[0] === 0) {
        return res.status(404).send({ message: 'Paso no encontrado' });
      }
      const step = await Step.findByPk(req.params.id);
      res.status(200).send(step);
    } catch (error) {
      res.status(500).send({ message: 'Error al actualizar el paso', error });
    }
  },

  async destroy(req, res) {
    try {
      const deleted = await Step.destroy({
        where: { stepId: req.params.id }
      });
      if (deleted === 0) {
        return res.status(404).send({ message: 'Paso no encontrado' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).send({ message: 'Error al eliminar el paso', error });
    }
  }
};

module.exports = StepController;
