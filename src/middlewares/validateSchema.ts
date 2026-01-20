import { AnyZodObject } from 'zod';
import { Request, Response, NextFunction } from 'express';

export const validateSchema =
  (schema: AnyZodObject) => (req: Request, res: Response, cb: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: 'Dados inválidos',
        errors: result.error.flatten().fieldErrors,
      });
    }

    req.body = result.data;
    cb();
  };
