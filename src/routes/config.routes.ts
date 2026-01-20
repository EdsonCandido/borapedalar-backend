import ConfigController from '@/controllers/ConfigController';
import { Router } from 'express';

const router = Router();

const controller = new ConfigController();
router.get('/ping', controller.ping);

export default router;
