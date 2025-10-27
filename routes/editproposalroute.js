
const express = require('express');
const router = express.Router();
const EditProposalController = require('../controllers/editproposalcontroller');
const { validatorEditProposalCreate, validatorEditProposalUpdate } = require('../validators/editproposalvalidator');
const auth = require('../middleware/auth');

router.get('/', auth, EditProposalController.get);
router.get('/:id', auth, EditProposalController.getById);
router.post('/', auth, validatorEditProposalCreate, EditProposalController.create);
router.put('/:id', auth, validatorEditProposalUpdate, EditProposalController.update);
router.delete('/:id', auth, EditProposalController.destroy);

module.exports = router;
