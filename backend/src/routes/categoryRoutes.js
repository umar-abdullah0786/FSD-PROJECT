import { Router } from 'express';
import * as categories from '../controllers/categoryController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/', requireAuth, categories.list);
export default router;
