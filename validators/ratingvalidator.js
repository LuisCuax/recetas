
const { body } = require('express-validator');
const Recipe = require('../models/recipemodel');
const User = require('../models/usermodel');

const validatorRatingCreate = [
  body('recipeId')
    .notEmpty().withMessage('El ID de la receta es requerido')
    .isInt().withMessage('El ID de la receta debe ser un número entero')
    .custom(async (value) => {
      const recipe = await Recipe.findByPk(value);
      if (!recipe) {
        return Promise.reject('Receta no encontrada');
      }
    }),
  body('userId')
    .notEmpty().withMessage('El ID de usuario es requerido')
    .isInt().withMessage('El ID de usuario debe ser un número entero')
    .custom(async (value) => {
      const user = await User.findByPk(value);
      if (!user) {
        return Promise.reject('Usuario no encontrado');
      }
    }),
  body('score')
    .notEmpty().withMessage('La puntuación es requerida')
    .isInt({ min: 1, max: 5 }).withMessage('La puntuación debe ser un número entero entre 1 y 5'),
  body('comment').optional()
];

const validatorRatingUpdate = [
  body('recipeId')
    .optional()
    .isInt().withMessage('El ID de la receta debe ser un número entero')
    .custom(async (value) => {
      const recipe = await Recipe.findByPk(value);
      if (!recipe) {
        return Promise.reject('Receta no encontrada');
      }
    }),
  body('userId')
    .optional()
    .isInt().withMessage('El ID de usuario debe ser un número entero')
    .custom(async (value) => {
      const user = await User.findByPk(value);
      if (!user) {
        return Promise.reject('Usuario no encontrado');
      }
    }),
  body('score')
    .optional()
    .isInt({ min: 1, max: 5 }).withMessage('La puntuación debe ser un número entero entre 1 y 5'),
  body('comment').optional()
];

module.exports = { validatorRatingCreate, validatorRatingUpdate };
