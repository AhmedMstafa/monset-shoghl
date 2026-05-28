import { execSync } from 'child_process';

export function runSeed() {
  const time = new Date().toISOString();
  console.log(`[${time}] [CRON] 🔄 Starting database reset...`);

  try {
    execSync('npx tsx prisma/seed.ts', { stdio: 'inherit' });
    console.log(`[${time}] [CRON] ✅ Database reset completed successfully.`);
  } catch (err) {
    console.error(`[${time}] [CRON] ❌ Seed failed:`, err);
  }
}
