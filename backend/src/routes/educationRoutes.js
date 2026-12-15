import { Router } from 'express';
import { body } from 'express-validator';
import Education from '../models/Education.js';
import { createCrudHandlers } from '../controllers/crudFactory.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();
const handlers = createCrudHandlers(Education, 'Education');

const educationValidators = [
  body('institution').trim().notEmpty().withMessage('Institution name is required'),
  body('degree').trim().notEmpty().withMessage('Degree is required'),
  body('department').trim().notEmpty().withMessage('Department is required'),
  body('startYear').trim().notEmpty().withMessage('Start year is required'),
  body('endYear').trim().notEmpty().withMessage('End year is required'),
  validateRequest,
];

router.get('/', handlers.getAll);
router.get('/:id', handlers.getOne);
router.post('/', protect, educationValidators, handlers.create);
router.put('/:id', protect, educationValidators, handlers.update);
router.delete('/:id', protect, handlers.remove);

export default router;
