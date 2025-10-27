
const express = require('express');
const router = express.Router();
const CategoryController = require('../controllers/categorycontroller');
const { validatorCategoryCreate, validatorCategoryUpdate } = require('../validators/categoryvalidator');
const auth = require('../middleware/auth');

router.get('/', CategoryController.get);
router.get('/:id', CategoryController.getById);
router.post('/', auth, validatorCategoryCreate, CategoryController.create);
router.put('/:id', auth, validatorCategoryUpdate, CategoryController.update);
router.delete('/:id', auth, CategoryController.destroy);

module.exports = router;
