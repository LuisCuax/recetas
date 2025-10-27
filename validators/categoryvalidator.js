
const { body } = require('express-validator');

const validatorCategoryCreate = [
  body('name')
    .notEmpty().withMessage('El nombre es requerido')
    .isLength({ max: 50 }).withMessage('El nombre debe tener menos de 50 caracteres')
];

const validatorCategoryUpdate = [
  body('name')
    .optional()
    .isLength({ max: 50 }).withMessage('El nombre debe tener menos de 50 caracteres')
];

module.exports = { validatorCategoryCreate, validatorCategoryUpdate };
