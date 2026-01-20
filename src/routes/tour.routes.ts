import { Router } from 'express';
import TourController from '@/controllers/TourController';

const router = Router();
const controller = new TourController();

router.get('/', controller.findMany);
router.get('/:cod', controller.findOne);
router.get('/my/', controller.findMyTours);
router.post('/', controller.store);

export default router;
