import { logger } from '@/lib/logger';
import { execSync } from 'child_process';

export function runSeed() {
  const time = new Date().toISOString();
  logger.log(`[${time}] [CRON] 🔄 Starting database reset...`);

  try {
    execSync('npx tsx prisma/seed.ts', { stdio: 'inherit' });
    logger.log(`[${time}] [CRON] ✅ Database reset completed successfully.`);
  } catch (err) {
    logger.error(`[${time}] [CRON] ❌ Seed failed:`, err);
  }
}
