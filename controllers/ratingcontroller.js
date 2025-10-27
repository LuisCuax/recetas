
const Rating = require('../models/ratingmodel');
const Recipe = require('../models/recipemodel');
const User = require('../models/usermodel');
const { validationResult } = require('express-validator');

const RatingController = {
  async get(req, res) {
    try {
      const ratings = await Rating.findAll({
        where: req.query,
        include: [Recipe, User]
      });
      res.status(200).send(ratings);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener las calificaciones', error });
    }
  },

  async getById(req, res) {
    try {
      const rating = await Rating.findByPk(req.params.id, {
        include: [Recipe, User]
      });
      if (!rating) {
        return res.status(404).send({ message: 'Calificación no encontrada' });
      }
      res.status(200).send(rating);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener la calificación', error });
    }
  },

  async create(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const rating = await Rating.create(req.body);
      res.status(201).send(rating);
    } catch (error) {
      res.status(500).send({ message: 'Error al crear la calificación', error });
    }
  },

  async update(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const updated = await Rating.update(req.body, {
        where: { ratingId: req.params.id }
      });
      if (updated[0] === 0) {
        return res.status(404).send({ message: 'Calificación no encontrada' });
      }
      const rating = await Rating.findByPk(req.params.id);
      res.status(200).send(rating);
    } catch (error) {
      res.status(500).send({ message: 'Error al actualizar la calificación', error });
    }
  },

  async destroy(req, res) {
    try {
      const deleted = await Rating.destroy({
        where: { ratingId: req.params.id }
      });
      if (deleted === 0) {
        return res.status(404).send({ message: 'Calificación no encontrada' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).send({ message: 'Error al eliminar la calificación', error });
    }
  }
};

module.exports = RatingController;
