import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

const connectionString =
  process.env['DATABASE_URL_LOCAL'] ?? process.env['DATABASE_URL'];

if (!connectionString) {
  throw new Error('DATABASE_URL_LOCAL or DATABASE_URL must be defined');
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });
export { prisma };
