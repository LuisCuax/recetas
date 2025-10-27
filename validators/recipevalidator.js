
const { body } = require('express-validator');
const User = require('../models/usermodel');
const Category = require('../models/categorymodel');

const validatorRecipeCreate = [
  body('title')
    .notEmpty().withMessage('El título es requerido')
    .isLength({ max: 150 }).withMessage('El título debe tener menos de 150 caracteres'),
  body('description').optional(),
  body('totalPrepTime')
    .notEmpty().withMessage('El tiempo total de preparación es requerido')
    .isInt().withMessage('El tiempo total de preparación debe ser un número entero'),
  body('authorId')
    .notEmpty().withMessage('El ID del autor es requerido')
    .isInt().withMessage('El ID del autor debe ser un número entero')
    .custom(async (value) => {
      const user = await User.findByPk(value);
      if (!user) {
        return Promise.reject('Autor no encontrado');
      }
    }),
  body('categoryId')
    .notEmpty().withMessage('El ID de la categoría es requerido')
    .isInt().withMessage('El ID de la categoría debe ser un número entero')
    .custom(async (value) => {
        const category = await Category.findByPk(value);
        if (!category) {
          return Promise.reject('Categoría no encontrada');
        }
      }),
  body('viewCount').optional().isInt(),
  body('isPremium').optional().isBoolean(),
  body('price')
    .notEmpty().withMessage('El precio es requerido')
    .isDecimal().withMessage('El precio debe ser un número decimal')
];

const validatorRecipeUpdate = [
    body('title')
    .optional()
    .isLength({ max: 150 }).withMessage('El título debe tener menos de 150 caracteres'),
  body('description').optional(),
  body('totalPrepTime')
    .optional()
    .isInt().withMessage('El tiempo total de preparación debe ser un número entero'),
  body('authorId')
    .optional()
    .isInt().withMessage('El ID del autor debe ser un número entero')
    .custom(async (value) => {
      const user = await User.findByPk(value);
      if (!user) {
        return Promise.reject('Autor no encontrado');
      }
    }),
  body('categoryId')
    .optional()
    .isInt().withMessage('El ID de la categoría debe ser un número entero')
    .custom(async (value) => {
        const category = await Category.findByPk(value);
        if (!category) {
          return Promise.reject('Categoría no encontrada');
        }
      }),
  body('viewCount').optional().isInt(),
  body('isPremium').optional().isBoolean(),
  body('price')
    .optional()
    .isDecimal().withMessage('El precio debe ser un número decimal')
];

module.exports = { validatorRecipeCreate, validatorRecipeUpdate };
