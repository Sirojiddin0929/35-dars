const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const modelController = require('../controllers/modelController.js');
const { runValidation } = require('../middleware/validator.js');

router.get('/', modelController.getAll);
router.get('/:id', modelController.getOne);
router.get('/brand/:brand_id', modelController.getByBrand);

router.post(
  '/',
  body('brand_id').isInt().withMessage('brand_id must be integer'),
  body('name').notEmpty().withMessage('name is required'),
  runValidation,
  modelController.create
);

router.put(
  '/:id',
  body('brand_id').isInt().withMessage('brand_id must be integer'),
  body('name').notEmpty().withMessage('name is required'),
  runValidation,
  modelController.update
);

router.delete('/:id', modelController.remove);

module.exports = router;
