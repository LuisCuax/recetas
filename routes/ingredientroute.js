
const express = require('express');
const router = express.Router();
const IngredientController = require('../controllers/ingredientcontroller');
const { validatorIngredientCreate, validatorIngredientUpdate } = require('../validators/ingredientvalidator');
const auth = require('../middleware/auth');

router.get('/', IngredientController.get);
router.get('/:id', IngredientController.getById);
router.post('/', auth, validatorIngredientCreate, IngredientController.create);
router.put('/:id', auth, validatorIngredientUpdate, IngredientController.update);
router.delete('/:id', auth, IngredientController.destroy);

module.exports = router;
