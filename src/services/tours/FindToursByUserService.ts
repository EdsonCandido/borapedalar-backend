import { prisma } from '@/database/prisma';

export default class FindToursByUserService {
  public async execute(userId: number) {
    const tours = await prisma.tour.findMany({
      where: {
        isActive: true,
        user: {
          cod: userId,
        },
      },
    });
    return tours;
  }
}
