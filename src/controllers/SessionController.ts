import logger from '@/middlewares/logger';
import { loginSchema } from '@/schemas/session/auth.schema';
import LoginService from '@/services/session/LoginService';
import { Request, Response } from 'express';

export default class SessionController {
  public async login(req: Request, res: Response): Promise<Response> {
    try {
      const parseResult = loginSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({
          message: 'Dados inválidos',
          errors: parseResult.error.flatten().fieldErrors,
        });
      }
      const service = new LoginService();
      const output = await service.execute(
        parseResult.data.login,
        parseResult.data.password,
      );

      return res.status(200).json(output);
    } catch (err) {
      logger.error(err);
      return res
        .status(400)
        .json({ message: (err as Error).message, error: (err as Error).stack });
    }
  }
  public async logout(req: Request, res: Response) {
    try {
      const { cod_user } = req.user;
    } catch (err) {
      logger.error(err);
      return res.status(400).send((err as Error).message);
    }
  }
  public async changePassword(req: Request, res: Response) {
    try {
    } catch (err) {
      logger.error(err);
      return res.status(400).send((err as Error).message);
    }
  }
  public async forgotPassword(req: Request, res: Response) {
    try {
    } catch (err) {
      logger.error(err);
      return res.status(400).send((err as Error).message);
    }
  }
  public async refreshToken(req: Request, res: Response) {
    try {
    } catch (err) {
      logger.error(err);
      return res.status(400).send((err as Error).message);
    }
  }
  public async forcerUpdate(req: Request, res: Response) {
    try {
    } catch (err) {
      logger.error(err);
      return res.status(400).send((err as Error).message);
    }
  }
}
