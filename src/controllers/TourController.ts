import logger from '@/middlewares/logger';
import FindManyTourService from '@/services/tours/FindManyTourService';
import FindToursByUserService from '@/services/tours/FindToursByUserService';
import { Request, Response } from 'express';

export default class TourController {
  public async findMany(req: Request, res: Response) {
    try {
      const service = new FindManyTourService();
      const output = await service.execute();
      return res.status(200).json(output);
    } catch (err) {
      logger.error(err);
      return res.status(400).send((err as Error).message);
    }
  }
  public async findOne(req: Request, res: Response) {}
  public async findMyTours(req: Request, res: Response) {
    try {
      const { cod_user } = req.user;
      const service = new FindToursByUserService();
      const output = await service.execute(cod_user);
      return res.status(200).json(output);
    } catch (err) {
      logger.error(err);
      return res.status(400).send((err as Error).message);
    }
  }
  public async store(req: Request, res: Response) {}
}
