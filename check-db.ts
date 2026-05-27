import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
  log: ['query', 'info', 'warn', 'error'],
});

async function main() {
  try {
    console.log('Checking database connection...');
    const result = await prisma.$queryRaw`SELECT 1 as connected`;
    console.log('DB connected:', result);

    const count = await prisma.user.count();
    console.log('Users count:', count);

    const users = await prisma.user.findMany({ take: 5 });
    console.log('Users:', JSON.stringify(users, null, 2));
  } catch (error: any) {
    console.error('Error:', error.message);
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}

main();
