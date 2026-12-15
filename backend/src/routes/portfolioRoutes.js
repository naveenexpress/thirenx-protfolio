import { Router } from 'express';
import { body } from 'express-validator';
import { getPortfolio, updatePortfolio } from '../controllers/portfolioController.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();

router.get('/', getPortfolio);

router.put(
  '/',
  protect,
  [
    body('fullName').optional().trim().notEmpty().withMessage('Full name cannot be empty'),
    body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
    body('email').optional().trim().isEmail().withMessage('Invalid email address'),
    validateRequest,
  ],
  updatePortfolio
);

export default router;
