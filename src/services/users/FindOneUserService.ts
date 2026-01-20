import { prisma } from '@/database/prisma';

export class FindOneUserService {
  public async execute(cod: number) {
    if (!cod) {
      throw new Error('ID inválido');
    }
    const userExist = await prisma.user.findUnique({
      where: {
        cod: cod,
      },
      select: {
        cod: true,
        name: true,
        login: true,
        role: true,
        profileImage: true,
        isActive: true,
        createdAt: true,
      },
    });
    return userExist;
  }
}
