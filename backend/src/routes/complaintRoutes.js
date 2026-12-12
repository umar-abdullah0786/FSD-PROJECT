import { Router } from 'express';
import * as complaints from '../controllers/complaintController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import { requireRole } from '../middleware/roleMiddleware.js';
import { validate } from '../middleware/validationMiddleware.js';
import { complaintRules, idRule, listRules, suggestRules } from '../validators/index.js';

const router = Router();
const student = [requireAuth, requireRole('student')];

router.post('/complaints', student, validate(complaintRules), complaints.create);
router.get('/complaints/my', student, validate(listRules), complaints.listMine);
router.get('/complaints/summary', student, complaints.summary);
router.get('/complaints/:id', requireAuth, validate(idRule), complaints.getOne);
router.get('/complaints/:id/history', requireAuth, validate(idRule), complaints.history);
router.get('/notifications', student, complaints.notifications);
router.post('/classification/suggest', requireAuth, validate(suggestRules), complaints.suggest);

export default router;
