
const { body } = require('express-validator');

const validatorIngredientCreate = [
  body('name')
    .notEmpty().withMessage('El nombre es requerido')
    .isLength({ max: 100 }).withMessage('El nombre debe tener menos de 100 caracteres')
];

const validatorIngredientUpdate = [
  body('name')
    .optional()
    .isLength({ max: 100 }).withMessage('El nombre debe tener menos de 100 caracteres')
];

module.exports = { validatorIngredientCreate, validatorIngredientUpdate };
