const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const customerController = require('../controllers/customerController.js');
const { runValidation } = require('../middleware/validator.js');

router.get('/', customerController.getAll);
router.get('/:id', customerController.getOne);

router.post(
  '/',
  body('name').notEmpty().withMessage('name is required'),
  body('phone_number').notEmpty().withMessage('phone_number is required'),
  runValidation,
  customerController.create
);

router.put(
  '/:id',
  body('phone_number').optional(),
  runValidation,
  customerController.update
);

router.delete('/:id', customerController.remove);

module.exports = router;
