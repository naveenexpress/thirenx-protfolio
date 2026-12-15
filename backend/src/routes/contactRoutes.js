import { Router } from 'express';
import { body } from 'express-validator';
import {
  submitContactMessage,
  getContactMessages,
  updateContactMessageStatus,
  deleteContactMessage,
} from '../controllers/contactController.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

router.post(
  '/',
  [
    body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
    body('email').trim().isEmail().withMessage('Please provide a valid email address'),
    body('subject')
      .trim()
      .isLength({ min: 3, max: 200 })
      .withMessage('Subject must be 3-200 characters'),
    body('message')
      .trim()
      .isLength({ min: 10, max: 5000 })
      .withMessage('Message must be at least 10 characters'),
    validateRequest,
  ],
  submitContactMessage
);

router.get('/', protect, getContactMessages);
router.patch(
  '/:id/status',
  protect,
  [
    body('status').isIn(['unread', 'read', 'replied']).withMessage('Invalid status value'),
    validateRequest,
  ],
  updateContactMessageStatus
);
router.delete('/:id', protect, deleteContactMessage);

export default router;
