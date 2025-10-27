
const { body } = require('express-validator');
const Recipe = require('../models/recipemodel');

const validatorStepCreate = [
  body('recipeId')
    .notEmpty().withMessage('El ID de la receta es requerido')
    .isInt().withMessage('El ID de la receta debe ser un número entero')
    .custom(async (value) => {
      const recipe = await Recipe.findByPk(value);
      if (!recipe) {
        return Promise.reject('Receta no encontrada');
      }
    }),
  body('stepNumber')
    .notEmpty().withMessage('El número de paso es requerido')
    .isInt().withMessage('El número de paso debe ser un número entero'),
  body('description')
    .notEmpty().withMessage('La descripción es requerida'),
  body('stepTime')
    .notEmpty().withMessage('El tiempo del paso es requerido')
    .isInt().withMessage('El tiempo del paso debe ser un número entero')
];

const validatorStepUpdate = [
  body('recipeId')
    .optional()
    .isInt().withMessage('El ID de la receta debe ser un número entero')
    .custom(async (value) => {
      const recipe = await Recipe.findByPk(value);
      if (!recipe) {
        return Promise.reject('Receta no encontrada');
      }
    }),
  body('stepNumber')
    .optional()
    .isInt().withMessage('El número de paso debe ser un número entero'),
  body('description')
    .optional(),
  body('stepTime')
    .optional()
    .isInt().withMessage('El tiempo del paso debe ser un número entero')
];

module.exports = { validatorStepCreate, validatorStepUpdate };
