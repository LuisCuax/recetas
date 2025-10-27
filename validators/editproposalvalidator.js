
const { body } = require('express-validator');
const Recipe = require('../models/recipemodel');
const User = require('../models/usermodel');

const validatorEditProposalCreate = [
  body('recipeId')
    .notEmpty().withMessage('El ID de la receta es requerido')
    .isInt().withMessage('El ID de la receta debe ser un número entero')
    .custom(async (value) => {
      const recipe = await Recipe.findByPk(value);
      if (!recipe) {
        return Promise.reject('Receta no encontrada');
      }
    }),
  body('proposerId')
    .notEmpty().withMessage('El ID del proponente es requerido')
    .isInt().withMessage('El ID del proponente debe ser un número entero')
    .custom(async (value) => {
      const user = await User.findByPk(value);
      if (!user) {
        return Promise.reject('Proponente no encontrado');
      }
    }),
  body('proposedChanges')
    .notEmpty().withMessage('Los cambios propuestos son requeridos')
    .isJSON().withMessage('Los cambios propuestos deben ser un objeto JSON válido'),
  body('status')
    .optional()
    .isIn(['pending', 'approved', 'rejected']).withMessage('Estado inválido')
];

const validatorEditProposalUpdate = [
  body('recipeId')
    .optional()
    .isInt().withMessage('El ID de la receta debe ser un número entero')
    .custom(async (value) => {
      const recipe = await Recipe.findByPk(value);
      if (!recipe) {
        return Promise.reject('Receta no encontrada');
      }
    }),
  body('proposerId')
    .optional()
    .isInt().withMessage('El ID del proponente debe ser un número entero')
    .custom(async (value) => {
      const user = await User.findByPk(value);
      if (!user) {
        return Promise.reject('Proponente no encontrado');
      }
    }),
  body('proposedChanges')
    .optional()
    .isJSON().withMessage('Los cambios propuestos deben ser un objeto JSON válido'),
  body('status')
    .optional()
    .isIn(['pending', 'approved', 'rejected']).withMessage('Estado inválido')
];

module.exports = { validatorEditProposalCreate, validatorEditProposalUpdate };
