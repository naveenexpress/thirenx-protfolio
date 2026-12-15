import { Router } from 'express';
import { body } from 'express-validator';
import { loginAdmin, getCurrentAdmin, updateAdminPassword } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

router.post(
  '/login',
  [
    body('email').trim().isEmail().withMessage('Please provide a valid email address'),
    body('password').notEmpty().withMessage('Password is required'),
    validateRequest,
  ],
  loginAdmin
);

router.get('/me', protect, getCurrentAdmin);

router.put(
  '/password',
  protect,
  [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword')
      .isLength({ min: 6 })
      .withMessage('New password must be at least 6 characters'),
    validateRequest,
  ],
  updateAdminPassword
);

export default router;
