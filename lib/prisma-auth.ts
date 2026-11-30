import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

// Separate Prisma client for auth with adapter
const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)

const globalForPrismaAuth = globalThis as unknown as {
  prismaAuth: PrismaClient | undefined
}

export const prismaAuth = globalForPrismaAuth.prismaAuth ?? new PrismaClient({ adapter })

if (process.env.NODE_ENV !== 'production') globalForPrismaAuth.prismaAuth = prismaAuth
