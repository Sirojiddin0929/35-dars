const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const orderController = require('../controllers/orderController.js');
const { runValidation } = require('../middleware/validator.js');

router.get('/', orderController.getAll);
router.get('/:id', orderController.getOne);
router.get('/customer/:customer_id', orderController.getByCustomer);

router.post(
  '/',
  body('customer_id').isInt().withMessage('customer_id must be integer'),
  body('order_items').isArray({ min: 1 }).withMessage('order_items must be non-empty array'),
  body('order_items.*.phone_id').isInt().withMessage('phone_id must be integer'),
  body('order_items.*.quantity').isInt({ min: 1 }).withMessage('quantity must be integer >= 1'),
  runValidation,
  orderController.create
);

router.put('/:id', orderController.update); 
router.patch('/:id/status', body('order_status').notEmpty().withMessage('order_status required'), runValidation, orderController.updateStatus);
router.delete('/:id', orderController.remove);

module.exports = router;
