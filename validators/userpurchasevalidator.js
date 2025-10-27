
const { body } = require('express-validator');
const User = require('../models/usermodel');
const Recipe = require('../models/recipemodel');

const validatorUserPurchaseCreate = [
  body('userId')
    .notEmpty().withMessage('El ID de usuario es requerido')
    .isInt().withMessage('El ID de usuario debe ser un número entero')
    .custom(async (value) => {
      const user = await User.findByPk(value);
      if (!user) {
        return Promise.reject('Usuario no encontrado');
      }
    }),
  body('recipeId')
    .notEmpty().withMessage('El ID de la receta es requerido')
    .isInt().withMessage('El ID de la receta debe ser un número entero')
    .custom(async (value) => {
      const recipe = await Recipe.findByPk(value);
      if (!recipe) {
        return Promise.reject('Receta no encontrada');
      }
    }),
  body('amountPaid')
    .notEmpty().withMessage('El monto pagado es requerido')
    .isDecimal().withMessage('El monto pagado debe ser un número decimal')
];

const validatorUserPurchaseUpdate = [
  body('userId')
    .optional()
    .isInt().withMessage('El ID de usuario debe ser un número entero')
    .custom(async (value) => {
      const user = await User.findByPk(value);
      if (!user) {
        return Promise.reject('Usuario no encontrado');
      }
    }),
  body('recipeId')
    .optional()
    .isInt().withMessage('El ID de la receta debe ser un número entero')
    .custom(async (value) => {
      const recipe = await Recipe.findByPk(value);
      if (!recipe) {
        return Promise.reject('Receta no encontrada');
      }
    }),
  body('amountPaid')
    .optional()
    .isDecimal().withMessage('El monto pagado debe ser un número decimal')
];

module.exports = { validatorUserPurchaseCreate, validatorUserPurchaseUpdate };
