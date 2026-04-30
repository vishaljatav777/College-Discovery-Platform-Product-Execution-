import { Router } from 'express';
import * as predictorController from '../controllers/predictorController';

const router = Router();

// Predictor routes
router.post('/predict', predictorController.predictColleges);

export default router;
