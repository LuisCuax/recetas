
const express = require('express');
const router = express.Router();
const UserController = require('../controllers/usercontroller');
const { validatorUserCreate, validatorUserUpdate, validatorUserLogin } = require('../validators/uservalidator');
const auth = require('../middleware/auth');

router.get('/', auth, UserController.get);
router.get('/:id', auth, UserController.getById);
router.post('/', validatorUserCreate, UserController.create);
router.post('/login', validatorUserLogin, UserController.login);
router.put('/:id', auth, validatorUserUpdate, UserController.update);
router.delete('/:id', auth, UserController.destroy);

module.exports = router;
