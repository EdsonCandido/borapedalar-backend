import { prisma } from '@/database/prisma';

export default class CheckHealthService {
  public async execute() {
    const start = Date.now();
    let databaseStatus: 'healthy' | 'down' = 'healthy';

    try {
      await prisma.$queryRaw`SELECT 1`;
    } catch {
      databaseStatus = 'down';
    }

    const duration = Date.now() - start;
    const isHealthy = databaseStatus === 'healthy';

    return {
      status: isHealthy ? 'ok' : 'degraded',
      uptime: process.uptime(),
      responseTimeMs: duration,
      timestamp: new Date().toISOString(),
      services: {
        api: 'healthy',
        database: databaseStatus,
      },
    };
  }
}
