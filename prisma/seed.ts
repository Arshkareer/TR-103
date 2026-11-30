import 'dotenv/config'
import { prisma } from '../lib/prisma'
import bcrypt from 'bcryptjs'

async function main() {
  console.log('🌱 Starting seed...')

  // Create sample mentors
  const mentors = [
    {
      name: 'Dr. Vandna',
      urn: 'MENTOR001',
      employeeId: 'EMP001',
      department: 'Computer Science',
      email: 'vandna@university.edu',
      phone: '+91-9876543210'
    },
    {
      name: 'Dr. Gitanjali',
      urn: 'MENTOR002',
      employeeId: 'EMP002',
      department: 'Computer Science',
      email: 'gitanjali@university.edu',
      phone: '+91-9876543211'
    },
    {
      name: 'Dr. Kamaljit Kaur Dhillon',
      urn: 'MENTOR003',
      employeeId: 'EMP003',
      department: 'Computer Science',
      email: 'kamaljit.dhillon@university.edu',
      phone: '+91-9876543212'
    },
    {
      name: 'Dr. Jaspreet Kaur',
      urn: 'MENTOR004',
      employeeId: 'EMP004',
      department: 'Computer Science',
      email: 'jaspreet.kaur@university.edu',
      phone: '+91-9876543213'
    }
  ]

  const password = await bcrypt.hash('mentor123', 10)

  for (const mentorData of mentors) {
    const mentor = await prisma.user.create({
      data: {
        urn: mentorData.urn,
        name: mentorData.name,
        email: mentorData.email,
        password,
        role: 'MENTOR',
        mentor: {
          create: {
            employeeId: mentorData.employeeId,
            department: mentorData.department,
            phone: mentorData.phone
          }
        }
      }
    })
    console.log(`✅ Created mentor: ${mentor.name}`)
  }

  // Create Dean account
  const deanPassword = await bcrypt.hash('dean123', 10)
  const dean = await prisma.user.create({
    data: {
      urn: 'DEAN001',
      name: 'Dr. Akshay Girdhar',
      email: 'dean.welfare@university.edu',
      password: deanPassword,
      role: 'DEAN'
    }
  })
  console.log(`✅ Created dean: ${dean.name}`)

  // Create Admin account
  const adminPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.create({
    data: {
      urn: 'ADMIN001',
      name: 'System Admin',
      email: 'admin@university.edu',
      password: adminPassword,
      role: 'ADMIN'
    }
  })
  console.log(`✅ Created admin: ${admin.name}`)

  console.log('\n🎉 Seed completed successfully!')
  console.log('\n📝 Login Credentials:')
  console.log('─────────────────────────────────────')
  console.log('Mentors:')
  console.log('  URN: MENTOR001, Password: mentor123')
  console.log('  URN: MENTOR002, Password: mentor123')
  console.log('  URN: MENTOR003, Password: mentor123')
  console.log('  URN: MENTOR004, Password: mentor123')
  console.log('\nDean:')
  console.log('  URN: DEAN001, Password: dean123')
  console.log('\nAdmin:')
  console.log('  URN: ADMIN001, Password: admin123')
  console.log('─────────────────────────────────────\n')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
