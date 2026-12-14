import { PrismaClient } from '@prisma/client';

// One shared client, so the app does not open a connection pool per file.
export const prisma = new PrismaClient();
