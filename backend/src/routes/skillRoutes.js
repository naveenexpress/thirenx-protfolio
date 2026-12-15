import { Router } from 'express';
import { body } from 'express-validator';
import Skill, { SKILL_CATEGORIES } from '../models/Skill.js';
import { createCrudHandlers } from '../controllers/crudFactory.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = Router();
const handlers = createCrudHandlers(Skill, 'Skill');

const skillValidators = [
  body('name').trim().notEmpty().withMessage('Skill name is required'),
  body('category')
    .isIn(SKILL_CATEGORIES)
    .withMessage(`Category must be one of: ${SKILL_CATEGORIES.join(', ')}`),
  body('proficiency')
    .isInt({ min: 1, max: 100 })
    .withMessage('Proficiency must be a number between 1 and 100'),
  validateRequest,
];

router.get('/', handlers.getAll);
router.get('/:id', handlers.getOne);
router.post('/', protect, skillValidators, handlers.create);
router.put('/:id', protect, skillValidators, handlers.update);
router.delete('/:id', protect, handlers.remove);

export default router;
