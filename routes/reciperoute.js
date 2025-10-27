
const express = require('express');
const router = express.Router();
const RecipeController = require('../controllers/recipecontroller');
const { validatorRecipeCreate, validatorRecipeUpdate } = require('../validators/recipevalidator');
const auth = require('../middleware/auth');

router.get('/', RecipeController.get);
router.get('/:id', RecipeController.getById);
router.post('/', auth, validatorRecipeCreate, RecipeController.create);
router.put('/:id', auth, validatorRecipeUpdate, RecipeController.update);
router.delete('/:id', auth, RecipeController.destroy);

module.exports = router;
