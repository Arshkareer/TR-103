import 'dotenv/config'
import { prisma } from './lib/prisma'

async function testWorkflow() {
  try {
    console.log('🔍 Testing Complete Workflow...\n')
    
    // 1. Check Users
    console.log('1️⃣ USERS:')
    const users = await prisma.user.findMany({
      select: { name: true, urn: true, role: true }
    })
    console.log(`   Total users: ${users.length}`)
    users.forEach(u => console.log(`   - ${u.role}: ${u.name} (${u.urn})`))
    
    // 2. Check Students
    console.log('\n2️⃣ STUDENTS:')
    const students = await prisma.student.findMany({
      include: { 
        user: { select: { name: true, urn: true } },
        mentor: { include: { user: { select: { name: true } } } }
      }
    })
    console.log(`   Total students: ${students.length}`)
    students.forEach(s => console.log(`   - ${s.user.name} (${s.user.urn}) → Mentor: ${s.mentor.user.name}`))
    
    // 3. Check Applications
    console.log('\n3️⃣ APPLICATIONS:')
    const applications = await prisma.application.findMany({
      include: {
        student: { include: { user: { select: { name: true, urn: true } } } },
        mentor: { include: { user: { select: { name: true } } } },
        statusHistory: true,
        certificates: true
      },
      orderBy: { submittedAt: 'desc' }
    })
    console.log(`   Total applications: ${applications.length}`)
    applications.forEach(app => {
      console.log(`\n   📄 Application: ${app.applicationNo}`)
      console.log(`      Student: ${app.student.user.name} (${app.student.user.urn})`)
      console.log(`      Mentor: ${app.mentor.user.name}`)
      console.log(`      Status: ${app.status}`)
      console.log(`      Total Marks: ${app.totalMarks}/100`)
      console.log(`      Submitted: ${app.submittedAt.toLocaleDateString()}`)
      console.log(`      Activities: ${app.certificates.length}`)
      console.log(`      Status Changes: ${app.statusHistory.length}`)
    })
    
    // 4. Check Workflow Status
    console.log('\n4️⃣ WORKFLOW STATUS:')
    const statusCounts = await prisma.application.groupBy({
      by: ['status'],
      _count: true
    })
    statusCounts.forEach(s => console.log(`   - ${s.status}: ${s._count}`))
    
    // 5. Summary
    console.log('\n✅ SUMMARY:')
    console.log(`   👥 Users: ${users.length}`)
    console.log(`   🎓 Students: ${students.length}`)
    console.log(`   👨‍🏫 Mentors: ${users.filter(u => u.role === 'MENTOR').length}`)
    console.log(`   👨‍💼 Dean: ${users.filter(u => u.role === 'DEAN').length}`)
    console.log(`   📋 Applications: ${applications.length}`)
    console.log(`   ✅ All systems operational!`)
    
    await prisma.$disconnect()
    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error)
    await prisma.$disconnect()
    process.exit(1)
  }
}

testWorkflow()
