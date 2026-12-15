import { Router } from 'express';
import { body } from 'express-validator';
import Certification from '../models/Certification.js';
import { createCrudHandlers } from '../controllers/crudFactory.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();
const handlers = createCrudHandlers(Certification, 'Certification');

const certificationValidators = [
  body('title').trim().notEmpty().withMessage('Certification title is required'),
  body('organization').trim().notEmpty().withMessage('Organization is required'),
  body('issueDate').trim().notEmpty().withMessage('Completion date is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  validateRequest,
];

router.get('/', handlers.getAll);
router.get('/:id', handlers.getOne);
router.post('/', protect, certificationValidators, handlers.create);
router.put('/:id', protect, certificationValidators, handlers.update);
router.delete('/:id', protect, handlers.remove);

export default router;
