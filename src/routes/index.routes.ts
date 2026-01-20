import env from '@/config/env';
import { Router } from 'express';
import userRoutes from '@/routes/user.routes';
import sessionRoutes from '@/routes/session.routes';
import configRoutes from '@/routes/config.routes';
import tuorRoutes from '@/routes/tour.routes';
import IsAuthenticated from '@/middlewares/IsAuthenticated';

const router = Router();

router.get('/', function (req, res, next) {
  res.status(200).json({
    message: 'API',
    development: '@ZUKO',
    environment: env.NODE_ENV,
    version: process.env.npm_package_version || '1.0.0',
  });
});

router.use('/config', configRoutes);
router.use('/session', sessionRoutes);
router.use('/users', IsAuthenticated(['admin']), userRoutes);
router.use('/tours', IsAuthenticated([]), tuorRoutes);

export default router;
