import 'dotenv/config'
import { prisma } from './lib/prisma'

async function testConnection() {
  try {
    console.log('🔄 Testing database connection...')
    
    const result = await prisma.$queryRaw`SELECT NOW()`
    console.log('✅ Database connection successful!')
    console.log('Server time:', result)
    
    const userCount = await prisma.user.count()
    console.log(`📊 Total users in database: ${userCount}`)
    
    await prisma.$disconnect()
    process.exit(0)
  } catch (error) {
    console.error('❌ Database connection failed!')
    console.error(error)
    await prisma.$disconnect()
    process.exit(1)
  }
}

testConnection()
