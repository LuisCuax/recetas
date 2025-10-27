
const { body } = require('express-validator');
const Recipe = require('../models/recipemodel');
const Ingredient = require('../models/ingredientmodel');

const validatorRecipeIngredientCreate = [
  body('recipeId')
    .notEmpty().withMessage('El ID de la receta es requerido')
    .isInt().withMessage('El ID de la receta debe ser un número entero')
    .custom(async (value) => {
      const recipe = await Recipe.findByPk(value);
      if (!recipe) {
        return Promise.reject('Receta no encontrada');
      }
    }),
  body('ingredientId')
    .notEmpty().withMessage('El ID del ingrediente es requerido')
    .isInt().withMessage('El ID del ingrediente debe ser un número entero')
    .custom(async (value) => {
      const ingredient = await Ingredient.findByPk(value);
      if (!ingredient) {
        return Promise.reject('Ingrediente no encontrado');
      }
    }),
  body('quantity')
    .notEmpty().withMessage('La cantidad es requerida')
    .isLength({ max: 50 }).withMessage('La cantidad debe tener menos de 50 caracteres'),
  body('unit')
    .notEmpty().withMessage('La unidad es requerida')
    .isLength({ max: 50 }).withMessage('La unidad debe tener menos de 50 caracteres')
];

const validatorRecipeIngredientUpdate = [
  body('recipeId')
    .optional()
    .isInt().withMessage('El ID de la receta debe ser un número entero')
    .custom(async (value) => {
      const recipe = await Recipe.findByPk(value);
      if (!recipe) {
        return Promise.reject('Receta no encontrada');
      }
    }),
  body('ingredientId')
    .optional()
    .isInt().withMessage('El ID del ingrediente debe ser un número entero')
    .custom(async (value) => {
      const ingredient = await Ingredient.findByPk(value);
      if (!ingredient) {
        return Promise.reject('Ingrediente no encontrado');
      }
    }),
  body('quantity')
    .optional()
    .isLength({ max: 50 }).withMessage('La cantidad debe tener menos de 50 caracteres'),
  body('unit')
    .optional()
    .isLength({ max: 50 }).withMessage('La unidad debe tener menos de 50 caracteres')
];

module.exports = { validatorRecipeIngredientCreate, validatorRecipeIngredientUpdate };
