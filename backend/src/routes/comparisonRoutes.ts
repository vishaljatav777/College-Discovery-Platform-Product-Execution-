import { Router } from 'express';
import * as comparisonController from '../controllers/comparisonController';

const router = Router();

// Comparison routes
router.post('/', comparisonController.createComparison);
router.get('/', comparisonController.getComparison);
router.get('/all', comparisonController.getAllComparisons);

export default router;
