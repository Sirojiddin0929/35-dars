const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const phoneController = require('../controllers/phoneController.js');
const { runValidation } = require('../middleware/validator.js');

router.get('/', phoneController.getAll);
router.get('/:id', phoneController.getOne);
router.get('/model/:model_id', phoneController.getByModel);

router.post(
  '/',
  body('name').notEmpty().withMessage('name is required'),
  body('price').isNumeric().withMessage('price must be numeric'),
  body('brand_id').isInt().withMessage('brand_id must be integer'),
  body('model_id').isInt().withMessage('model_id must be integer'),
  runValidation,
  phoneController.create
);

router.put(
  '/:id',
  body('price').optional().isNumeric().withMessage('price must be numeric'),
  body('brand_id').optional().isInt().withMessage('brand_id must be integer'),
  body('model_id').optional().isInt().withMessage('model_id must be integer'),
  runValidation,
  phoneController.update
);

router.delete('/:id', phoneController.remove);

module.exports = router;
