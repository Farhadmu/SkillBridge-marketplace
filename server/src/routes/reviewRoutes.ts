import { Router } from 'express';
import { createReview, getReviews } from '../controllers/reviewController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();

router.get('/:serviceId', getReviews);
router.post('/', authMiddleware, createReview);

export default router;
