import 'dotenv/config'
import { prisma } from './lib/prisma'

async function checkUsers() {
  const users = await prisma.user.findMany({
    select: {
      urn: true,
      name: true,
      role: true,
    }
  })
  
  console.log('\n📋 Users in database:')
  console.log('─────────────────────────────────────')
  users.forEach(u => {
    console.log(`URN: ${u.urn.padEnd(15)} | Name: ${u.name.padEnd(30)} | Role: ${u.role}`)
  })
  console.log('─────────────────────────────────────\n')
  
  await prisma.$disconnect()
}

checkUsers()
