const express = require('express');
const { body, param } = require('express-validator');
const {
  createOrder, getMyOrders, getAllOrders, getOrder, updateOrderStatus,
} = require('../controllers/orderController');
const { authenticate, authorize } = require('../middlewares/auth');
const { validate } = require('../middlewares/validator');

const router = express.Router();

router.use(authenticate);

router.post('/',
  [
    body('items').isArray({ min: 1 }).withMessage('Items must be a non-empty array'),
    body('items.*.product').isMongoId().withMessage('Invalid product ID in items'),
    body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
    body('shippingAddress.street').notEmpty().withMessage('Street is required'),
    body('shippingAddress.city').notEmpty().withMessage('City is required'),
    body('shippingAddress.zip').notEmpty().withMessage('ZIP code is required'),
    body('shippingAddress.country').notEmpty().withMessage('Country is required'),
  ],
  validate,
  createOrder
);

router.get('/my',          getMyOrders);
router.get('/admin',       authorize('admin'), getAllOrders);

router.get('/:id',
  param('id').isMongoId().withMessage('Invalid order ID'),
  validate,
  getOrder
);

router.put('/:id/status',
  authorize('admin'),
  [
    param('id').isMongoId().withMessage('Invalid order ID'),
    body('status')
      .isIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
      .withMessage('Invalid status value'),
  ],
  validate,
  updateOrderStatus
);

module.exports = router;
