
const express = require('express');
const router = express.Router();
const RecipeIngredientController = require('../controllers/recipeingredientcontroller');
const { validatorRecipeIngredientCreate, validatorRecipeIngredientUpdate } = require('../validators/recipeingredientvalidator');
const auth = require('../middleware/auth');

router.get('/', auth, RecipeIngredientController.get);
router.get('/:id', auth, RecipeIngredientController.getById);
router.post('/', auth, validatorRecipeIngredientCreate, RecipeIngredientController.create);
router.put('/:id', auth, validatorRecipeIngredientUpdate, RecipeIngredientController.update);
router.delete('/:id', auth, RecipeIngredientController.destroy);

module.exports = router;
