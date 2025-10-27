
const express = require('express');
const router = express.Router();
const UserPurchaseController = require('../controllers/userpurchasecontroller');
const { validatorUserPurchaseCreate, validatorUserPurchaseUpdate } = require('../validators/userpurchasevalidator');
const auth = require('../middleware/auth');

router.get('/', auth, UserPurchaseController.get);
router.get('/:id', auth, UserPurchaseController.getById);
router.post('/', auth, validatorUserPurchaseCreate, UserPurchaseController.create);
router.put('/:id', auth, validatorUserPurchaseUpdate, UserPurchaseController.update);
router.delete('/:id', auth, UserPurchaseController.destroy);

module.exports = router;
