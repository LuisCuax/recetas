
const RecipeIngredient = require('../models/recipeingredientmodel');
const Recipe = require('../models/recipemodel');
const Ingredient = require('../models/ingredientmodel');
const { validationResult } = require('express-validator');

const RecipeIngredientController = {
  async get(req, res) {
    try {
      const recipeIngredients = await RecipeIngredient.findAll({
        where: req.query,
        include: [Recipe, Ingredient]
      });
      res.status(200).send(recipeIngredients);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener los ingredientes de la receta', error });
    }
  },

  async getById(req, res) {
    try {
      const recipeIngredient = await RecipeIngredient.findByPk(req.params.id, {
        include: [Recipe, Ingredient]
      });
      if (!recipeIngredient) {
        return res.status(404).send({ message: 'Ingrediente de receta no encontrado' });
      }
      res.status(200).send(recipeIngredient);
    } catch (error) {
      res.status(500).send({ message: 'Error al obtener el ingrediente de la receta', error });
    }
  },

  async create(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const recipeIngredient = await RecipeIngredient.create(req.body);
      res.status(201).send(recipeIngredient);
    } catch (error) {
      res.status(500).send({ message: 'Error al crear el ingrediente de la receta', error });
    }
  },

  async update(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const updated = await RecipeIngredient.update(req.body, {
        where: { recipeIngredientId: req.params.id }
      });
      if (updated[0] === 0) {
        return res.status(404).send({ message: 'Ingrediente de receta no encontrado' });
      }
      const recipeIngredient = await RecipeIngredient.findByPk(req.params.id);
      res.status(200).send(recipeIngredient);
    } catch (error) {
      res.status(500).send({ message: 'Error al actualizar el ingrediente de la receta', error });
    }
  },

  async destroy(req, res) {
    try {
      const deleted = await RecipeIngredient.destroy({
        where: { recipeIngredientId: req.params.id }
      });
      if (deleted === 0) {
        return res.status(404).send({ message: 'Ingrediente de receta no encontrado' });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).send({ message: 'Error al eliminar el ingrediente de la receta', error });
    }
  }
};

module.exports = RecipeIngredientController;
