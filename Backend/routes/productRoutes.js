const express = require('express');
const { body, param } = require('express-validator');
const {
  getProducts, getProduct, createProduct, updateProduct, deleteProduct,
} = require('../controllers/productController');
const { authenticate, authorize } = require('../middlewares/auth');
const { validate } = require('../middlewares/validator');

const router = express.Router();

const CATEGORIES = ['mouse', 'keyboard', 'headset', 'chair', 'monitor', 'accessory'];

router.get('/', getProducts);

router.get('/:id',
  param('id').isMongoId().withMessage('Invalid product ID'),
  validate,
  getProduct
);

router.post('/',
  authenticate, authorize('admin'),
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('category').isIn(CATEGORIES).withMessage('Invalid category'),
    body('brand').trim().notEmpty().withMessage('Brand is required'),
    body('stock').isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  ],
  validate,
  createProduct
);

router.put('/:id',
  authenticate, authorize('admin'),
  param('id').isMongoId().withMessage('Invalid product ID'),
  validate,
  updateProduct
);

router.delete('/:id',
  authenticate, authorize('admin'),
  param('id').isMongoId().withMessage('Invalid product ID'),
  validate,
  deleteProduct
);

module.exports = router;
