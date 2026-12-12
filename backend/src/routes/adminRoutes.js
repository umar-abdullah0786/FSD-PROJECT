import { Router } from 'express';
import * as admin from '../controllers/adminController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import { requireRole } from '../middleware/roleMiddleware.js';
import { validate } from '../middleware/validationMiddleware.js';
import { categoryRules, idRule, listRules, statusRules } from '../validators/index.js';

const router = Router();
router.use(requireAuth, requireRole('admin'));

router.get('/dashboard', admin.dashboard);
router.get('/complaints', validate(listRules), admin.list);
router.get('/complaints/:id', validate(idRule), admin.getOne);
router.patch('/complaints/:id/category', validate(categoryRules), admin.changeCategory);
router.patch('/complaints/:id/status', validate(statusRules), admin.changeStatus);

export default router;
