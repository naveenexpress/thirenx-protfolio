import { Router } from 'express';
import { body } from 'express-validator';
import Experience from '../models/Experience.js';
import { createCrudHandlers } from '../controllers/crudFactory.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();
const handlers = createCrudHandlers(Experience, 'Experience');

const experienceValidators = [
  body('role').trim().notEmpty().withMessage('Role is required'),
  body('company').trim().notEmpty().withMessage('Company is required'),
  body('startDate').trim().notEmpty().withMessage('Start date is required'),
  validateRequest,
];

router.get('/', handlers.getAll);
router.get('/:id', handlers.getOne);
router.post('/', protect, experienceValidators, handlers.create);
router.put('/:id', protect, experienceValidators, handlers.update);
router.delete('/:id', protect, handlers.remove);

export default router;
