
const Recipe = require('../models/recipemodel');
const User = require('../models/usermodel');
const Category = require('../models/categorymodel');
const { validationResult } = require('express-validator');

const RecipeController = {
  async get(req, res) {
    try {
      const recipes = await Recipe.findAll({
        where: req.query,
        include: [{ model: User, as: 'author' }, { model: Category, as: 'category' }]
      });
      res.status(200).send(recipes);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener las recetas', error });
    }
  },

  async getById(req, res) {
    try {
      const recipe = await Recipe.findByPk(req.params.id, {
        include: [{ model: User, as: 'author' }, { model: Category, as: 'category' }]
      });
      if (!recipe) {
        return res.status(404).send({ message: 'Receta no encontrada' });
      }
      res.status(200).send(recipe);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener la receta', error });
    }
  },

  async create(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const recipe = await Recipe.create(req.body);
      res.status(201).send(recipe);
    } catch (error) {
      res.status(500).send({ message: 'Error al crear la receta', error });
    }
  },

  async update(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const updated = await Recipe.update(req.body, {
        where: { recipeId: req.params.id }
      });
      if (updated[0] === 0) {
        return res.status(404).send({ message: 'Receta no encontrada' });
      }
      const recipe = await Recipe.findByPk(req.params.id);
      res.status(200).send(recipe);
    } catch (error) {
      res.status(500).send({ message: 'Error al actualizar la receta', error });
    }
  },

  async destroy(req, res) {
    try {
      const deleted = await Recipe.destroy({
        where: { recipeId: req.params.id }
      });
      if (deleted === 0) {
        return res.status(404).send({ message: 'Receta no encontrada' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).send({ message: 'Error al eliminar la receta', error });
    }
  }
};

module.exports = RecipeController;
