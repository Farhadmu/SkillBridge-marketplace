import { Router } from 'express';
import { createService, deleteService, getMyServices, getServiceById, getServices } from '../controllers/serviceController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();

router.get('/', getServices);
router.get('/mine', authMiddleware, getMyServices);
router.get('/:id', getServiceById);
router.post('/', authMiddleware, createService);
router.delete('/:id', authMiddleware, deleteService);

export default router;
