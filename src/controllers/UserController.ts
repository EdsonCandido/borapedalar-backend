import logger from '@/middlewares/logger';
import { userSchema } from '@/schemas/session/user.schema';
import { StoreUserService } from '@/services/users/StoreUserService';
import { Request, Response } from 'express';

export default class UserController {
  public async getProfile(req: Request, res: Response) {}
  public async store(req: Request, res: Response) {
    try {
      const parseResult = userSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({
          message: 'Dados inválidos',
          errors: parseResult.error.flatten().fieldErrors,
        });
      }
      const service = new StoreUserService();
      const output = await service.execute(parseResult.data);
      return res.status(200).json(output);
    } catch (err) {
      logger.error(err);
      return res
        .status(400)
        .json({ message: (err as Error).message, error: (err as Error).stack });
    }
  }
  public async validLogin(req: Request, res: Response) {}
  public async changeActive(req: Request, res: Response) {}
}
