import env from '@/config/env';
import { prisma } from '@/database/prisma';
import { compare } from 'bcryptjs';
import { sign } from 'jsonwebtoken';

export default class LoginService {
  public async execute(login: string, password: string) {
    if (!login || !password) {
      throw new Error('Login ou senha inválidos');
    }

    const userExist = await prisma.user.findUnique({
      where: {
        login: login,
      },
      select: {
        login: true,
        name: true,
        role: true,
        isActive: true,
        createdAt: true,
        password: true,
        cod: true,
        profileImage: true,
      },
    });

    if (!userExist) {
      throw new Error('Login ou senha inválidos');
    }

    const passwordMatch = await compare(password, String(userExist.password));

    if (!passwordMatch) throw new Error('Login ou senha inválidos.');

    const payload = { cod_user: userExist.cod, role: userExist.role };

    const accessToken = sign(payload, env.ACCESS_TOKEN_SECRET, {
      subject: userExist.cod.toString(),
      expiresIn: env.ACCESS_TOKEN_EXPIRATION
        ? `${env.ACCESS_TOKEN_EXPIRATION}s`
        : '360s',
    });

    const refreshToken = sign(payload, env.REFRESH_TOKEN_SECRET, {
      subject: userExist.cod.toString(),
      expiresIn: env.REFRESH_TOKEN_EXPIRATION
        ? `${env.REFRESH_TOKEN_EXPIRATION}s`
        : '600s',
    });

    await prisma.user.update({
      where: {
        cod: userExist.cod,
      },
      data: {
        refreshToken,
      },
    });

    const { password: _, ...userSafe } = userExist;

    return {
      accessToken,
      refreshToken,
      user: userSafe,
    };
  }
}
