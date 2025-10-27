
const express = require('express');
const router = express.Router();
const RatingController = require('../controllers/ratingcontroller');
const { validatorRatingCreate, validatorRatingUpdate } = require('../validators/ratingvalidator');
const auth = require('../middleware/auth');

router.get('/', auth, RatingController.get);
router.get('/:id', auth, RatingController.getById);
router.post('/', auth, validatorRatingCreate, RatingController.create);
router.put('/:id', auth, validatorRatingUpdate, RatingController.update);
router.delete('/:id', auth, RatingController.destroy);

module.exports = router;
