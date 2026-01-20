import { Router } from 'express';
import UserController from '@/controllers/UserController';
import IsAuthenticated from '@/middlewares/IsAuthenticated';

const router = Router();

const controleler = new UserController();

router.get('/', controleler.getProfile);
router.post('/', controleler.store);
router.post('/valid', controleler.validLogin);
router.put('/:cod', IsAuthenticated(['admin']), controleler.changeActive);

export default router;
