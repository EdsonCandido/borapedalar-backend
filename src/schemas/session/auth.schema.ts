import { z } from 'zod';

export const loginSchema = z.object({
  login: z
    .string({
      required_error: 'Login é obrigatório',
      invalid_type_error: 'Login deve ser uma string',
    })
    .min(3, 'Login deve ter no mínimo 3 caracteres')
    .max(100, 'Login muito longo')
    .trim(),

  password: z
    .string({
      required_error: 'Senha é obrigatória',
      invalid_type_error: 'Senha deve ser uma string',
    })
    .min(6, 'Senha deve ter no mínimo 6 caracteres')
    .max(100, 'Senha muito longa'),
});

export type LoginInput = z.infer<typeof loginSchema>;
