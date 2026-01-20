import { prisma } from '@/database/prisma';
import { UserRole } from '@prisma/client';
import { hash } from 'bcryptjs';

type tInput = {
  cod?: number;
  name: string;
  login: string;
  role?: UserRole;
  password?: string;
  profileImage?: string;
};
export class StoreUserService {
  constructor() {}

  public async execute({
    login,
    name,
    password,
    role = 'users',
    profileImage,
    cod,
  }: tInput) {
    const userExist = await prisma.user.findUnique({
      where: {
        login: login,
      },
    });

    if (userExist) {
      throw new Error('Login ja cadastrado');
    }

    if (cod) {
      let payload: tInput = {
        login: login,
        name: name,
        password: password,
        role: role,
        profileImage: profileImage,
      };

      if (password) {
        payload.password = await hash(password, 10);
      } else {
        delete payload.password;
      }

      const update = await prisma.user.update({
        where: {
          cod: cod,
        },
        data: payload,
      });

      cod = update.cod;
    } else {
      const passwordHash = await hash(String(password), 10);

      const insert = await prisma.user.create({
        data: {
          login,
          name,
          password: passwordHash,
          role,
        },
      });

      cod = insert.cod;
    }

    const service = {};
    const output = {};

    return output;
  }
}
