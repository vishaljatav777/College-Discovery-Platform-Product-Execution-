import { Router } from 'express';
import * as collegeController from '../controllers/collegeController';

const router = Router();

// College routes
router.get('/', collegeController.getColleges);
router.get('/filters', collegeController.getFilters);
router.get('/:id', collegeController.getCollegeById);

export default router;
