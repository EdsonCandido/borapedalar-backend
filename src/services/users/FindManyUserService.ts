import { prisma } from '@/database/prisma';

export class FindManyUserService {
  public async execute() {
    const query = await prisma.user.findMany({
      select: {
        cod: true,
        name: true,
        login: true,
        role: true,
        profileImage: true,
        isActive: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return query;
  }
}
