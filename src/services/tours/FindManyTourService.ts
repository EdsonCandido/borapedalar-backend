import { prisma } from '@/database/prisma';

export default class FindManyTourService {
  public async execute() {
    const query = await prisma.tour.findMany({
      select: {
        cod: true,
        title: true,
        description: true,
        image: true,
        difficulty: true,
        isActive: true,
        createdAt: true,
        user: {
          select: {
            cod: true,
            name: true,
            profileImage: true,
            createdAt: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return query;
  }
}
