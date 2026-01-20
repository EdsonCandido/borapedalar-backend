import { prisma } from '@/database/prisma';

export default class FindOneTourService {
  public async execute(cod: number) {
    if (!cod) {
      throw new Error('ID inválido');
    }
    const tourExist = await prisma.tour.findUnique({
      where: {
        cod: cod,
        isActive: true,
      },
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
    });
    return tourExist;
  }
}
