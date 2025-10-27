
const Ingredient = require('../models/ingredientmodel');
const { validationResult } = require('express-validator');

const IngredientController = {
  async get(req, res) {
    try {
      const ingredients = await Ingredient.findAll({ where: req.query });
      res.status(200).send(ingredients);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener los ingredientes', error });
    }
  },

  async getById(req, res) {
    try {
      const ingredient = await Ingredient.findByPk(req.params.id);
      if (!ingredient) {
        return res.status(404).send({ message: 'Ingrediente no encontrado' });
      }
      res.status(200).send(ingredient);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener el ingrediente', error });
    }
  },

  async create(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const ingredient = await Ingredient.create(req.body);
      res.status(201).send(ingredient);
    } catch (error) {
      res.status(500).send({ message: 'Error al crear el ingrediente', error });
    }
  },

  async update(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const updated = await Ingredient.update(req.body, {
        where: { ingredientId: req.params.id }
      });
      if (updated[0] === 0) {
        return res.status(404).send({ message: 'Ingrediente no encontrado' });
      }
      const ingredient = await Ingredient.findByPk(req.params.id);
      res.status(200).send(ingredient);
    } catch (error) {
      res.status(500).send({ message: 'Error al actualizar el ingrediente', error });
    }
  },

  async destroy(req, res) {
    try {
      const deleted = await Ingredient.destroy({
        where: { ingredientId: req.params.id }
      });
      if (deleted === 0) {
        return res.status(404).send({ message: 'Ingrediente no encontrado' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).send({ message: 'Error al eliminar el ingrediente', error });
    }
  }
};

module.exports = IngredientController;
