const express = require('express');
const { body, param } = require('express-validator');
const {
  getProfile, updateProfile, changePassword, getAllUsers, deleteUser,
} = require('../controllers/userController');
const { authenticate, authorize } = require('../middlewares/auth');
const { validate } = require('../middlewares/validator');

const router = express.Router();

router.use(authenticate);

router.get('/me', getProfile);

router.put('/me',
  [
    body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
    body('phone').optional().isMobilePhone('any').withMessage('Invalid phone number'),
  ],
  validate,
  updateProfile
);

router.put('/me/password',
  [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword').isLength({ min: 8 }).withMessage('New password must be at least 8 characters'),
  ],
  validate,
  changePassword
);

router.get('/', authorize('admin'), getAllUsers);

router.delete('/:id',
  authorize('admin'),
  param('id').isMongoId().withMessage('Invalid user ID'),
  validate,
  deleteUser
);

module.exports = router;
