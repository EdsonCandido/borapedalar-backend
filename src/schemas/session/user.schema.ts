import { profile } from 'console';
import { z } from 'zod';

export const userSchema = z.object({
  cod: z.number().nullable(),
  name: z
    .string({
      required_error: 'Nome é obrigatório',
      invalid_type_error: 'Nome deve ser uma string',
    })
    .min(3, 'Nome deve ter no mínimo 3 caracteres')
    .max(100, 'Nome muito longo')
    .trim(),
  login: z
    .string({
      required_error: 'Login é obrigatório',
      invalid_type_error: 'Login deve ser uma string',
    })
    .min(3, 'Login deve ter no mínimo 3 caracteres')
    .trim(),
  role: z.enum(['admin', 'users']),
  password: z
    .string()
    .min(3, 'Login deve ter no mínimo 3 caracteres')
    .trim()
    .nullable(),
  profileImage: z.string().nullable(),
});
