import { main } from '@/../prisma/seed';
import { logger } from '@/lib/logger';

export async function runSeed(): Promise<void> {
  const time = new Date().toISOString();
  logger.log(`[${time}] [CRON] 🔄 Starting database reset...`);
  await main();
  logger.log(`[${time}] [CRON] ✅ Database reset completed successfully.`);
}
