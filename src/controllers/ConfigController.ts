import logger from '@/middlewares/logger';
import CheckHealthService from '@/services/health/CheckHealthService';
import { Request, Response } from 'express';

export default class ConfigController {
  public async ping(req: Request, res: Response) {
    try {
      const service = new CheckHealthService();
      const output = await service.execute();

      return res.status(200).json(output);
    } catch (err) {
      logger.error(err);
      return res.status(400).json({
        message: (err as Error).message,
        error: (err as Error).stack,
      });
    }
  }
}
