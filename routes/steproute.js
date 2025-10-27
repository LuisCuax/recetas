
const express = require('express');
const router = express.Router();
const StepController = require('../controllers/stepcontroller');
const { validatorStepCreate, validatorStepUpdate } = require('../validators/stepvalidator');
const auth = require('../middleware/auth');

router.get('/', auth, StepController.get);
router.get('/:id', auth, StepController.getById);
router.post('/', auth, validatorStepCreate, StepController.create);
router.put('/:id', auth, validatorStepUpdate, StepController.update);
router.delete('/:id', auth, StepController.destroy);

module.exports = router;
