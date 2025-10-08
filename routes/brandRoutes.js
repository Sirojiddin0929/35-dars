const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const brandController = require('../controllers/brandController.js');
const { runValidation } = require('../middleware/validator.js');

router.get('/', brandController.getAll);
router.get('/:id', brandController.getOne);
router.post(
  '/',
  body('name').notEmpty().withMessage('name is required'),
  runValidation,
  brandController.create
);
router.put(
  '/:id',
  body('name').notEmpty().withMessage('name is required'),
  runValidation,
  brandController.update
);
router.delete('/:id', brandController.remove);

module.exports = router;
