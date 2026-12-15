import { Router } from 'express';
import { body } from 'express-validator';
import Project from '../models/Project.js';
import { createCrudHandlers } from '../controllers/crudFactory.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();
const handlers = createCrudHandlers(Project, 'Project');

const projectValidators = [
  body('title').trim().notEmpty().withMessage('Project title is required'),
  body('description').trim().notEmpty().withMessage('Project description is required'),
  body('category').trim().notEmpty().withMessage('Project category is required'),
  body('technologies')
    .isArray({ min: 1 })
    .withMessage('At least one technology must be provided'),
  validateRequest,
];

router.get('/', handlers.getAll);
router.get('/:id', handlers.getOne);
router.post('/', protect, projectValidators, handlers.create);
router.put('/:id', protect, projectValidators, handlers.update);
router.delete('/:id', protect, handlers.remove);

export default router;
