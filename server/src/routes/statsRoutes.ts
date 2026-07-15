import { Router } from 'express';
import { getPlatformStats } from '../controllers/adminController';

const router = Router();

// Public, read-only platform stats used on the homepage (no sensitive data).
router.get('/', getPlatformStats);

export default router;
