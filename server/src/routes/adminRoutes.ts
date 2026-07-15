import { Router } from 'express';
import {
  getPlatformStats,
  getAllServicesAdmin,
  getAllUsersAdmin,
  getContactMessages,
  adminDeleteService,
  adminDeleteUser,
} from '../controllers/adminController';
import { authMiddleware } from '../middleware/authMiddleware';
import { adminMiddleware } from '../middleware/adminMiddleware';

const router = Router();

router.use(authMiddleware, adminMiddleware);

router.get('/stats', getPlatformStats);
router.get('/services', getAllServicesAdmin);
router.delete('/services/:id', adminDeleteService);
router.get('/users', getAllUsersAdmin);
router.delete('/users/:id', adminDeleteUser);
router.get('/messages', getContactMessages);

export default router;
