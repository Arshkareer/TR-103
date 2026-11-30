import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// Generate unique application number
function generateApplicationNumber(): string {
  const year = new Date().getFullYear()
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  return `APP-${year}-${random}`
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    
    if (!session || session.user.role !== "STUDENT") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    
    // Get student details
    const student = await prisma.student.findUnique({
      where: { userId: session.user.id },
      include: { mentor: true },
    })

    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 })
    }

    // Generate unique application number
    let applicationNo = generateApplicationNumber()
    
    // Ensure uniqueness
    let exists = await prisma.application.findUnique({
      where: { applicationNo },
    })
    
    while (exists) {
      applicationNo = generateApplicationNumber()
      exists = await prisma.application.findUnique({
        where: { applicationNo },
      })
    }

    // Calculate basic marks estimation
    let estimatedMarks = 0
    
    // Section A: Conduct (10 marks if no issues)
    const conductMarks = body.conduct?.umc || body.conduct?.misconduct ? 0 : 10
    
    // Count activities for basic estimation
    const activityCount = 
      (body.hackathons?.length || 0) +
      (body.publications?.length || 0) +
      (body.technicalActivities?.length || 0) +
      (body.onlineCourses?.length || 0) +
      (body.startups?.length || 0) +
      (body.memberships?.length || 0) +
      (body.sports?.length || 0) +
      (body.cultural?.length || 0) +
      (body.nss?.length || 0) +
      (body.sdg?.length || 0)
    
    // Basic estimation: 5 marks per activity, capped at 60 for B+C combined
    const sectionBCMarks = Math.min(activityCount * 5, 60)
    estimatedMarks = conductMarks + sectionBCMarks

    // Create application with basic structure
    const application = await prisma.application.create({
      data: {
        applicationNo,
        studentId: student.id,
        mentorId: student.mentorId,
        branch: body.studentInfo?.branch || student.branch,
        semester: body.studentInfo?.semester || "1st Semester",
        section: body.studentInfo?.section || student.section,
        academicYear: body.studentInfo?.academicYear || "2025-2026",
        conductData: body.conduct || { umc: false, misconduct: false },
        sectionAMarks: conductMarks,
        hackathons: body.hackathons || [],
        projectDetails: body.projectDetails || null,
        publications: body.publications || [],
        technicalActivities: body.technicalActivities || [],
        onlineCourses: body.onlineCourses || [],
        startups: body.startups || [],
        memberships: body.memberships || [],
        sports: body.sports || [],
        cultural: body.cultural || [],
        nccData: body.ncc || null,
        nss: body.nss || [],
        sdg: body.sdg || [],
        sagy: body.sagy || [],
        sectionBCMarks: sectionBCMarks,
        totalMarks: estimatedMarks,
        status: "SUBMITTED",
      },
    })

    // Store all form data as certificates/activities
    const certificatesToCreate = []

    // Section A: Conduct
    certificatesToCreate.push({
      applicationId: application.id,
      category: "SECTION_A",
      activityType: "Conduct",
      description: JSON.stringify(body.conduct),
      fileUrl: "pending",
      marksAwarded: conductMarks,
    })

    // Section B: Hackathons
    body.hackathons?.forEach((item: any, index: number) => {
      certificatesToCreate.push({
        applicationId: application.id,
        category: "SECTION_B",
        activityType: "Hackathon",
        description: JSON.stringify(item),
        fileUrl: "pending",
        marksAwarded: 0, // Mentor will assign
      })
    })

    // Section B: Projects
    if (body.projectDetails) {
      certificatesToCreate.push({
        applicationId: application.id,
        category: "SECTION_B",
        activityType: "Project",
        description: body.projectDetails,
        fileUrl: "pending",
        marksAwarded: 0,
      })
    }

    // Section B: Publications
    body.publications?.forEach((item: any) => {
      certificatesToCreate.push({
        applicationId: application.id,
        category: "SECTION_B",
        activityType: "Publication",
        description: JSON.stringify(item),
        fileUrl: "pending",
        marksAwarded: 0,
      })
    })

    // Section B: Technical Activities
    body.technicalActivities?.forEach((item: any) => {
      certificatesToCreate.push({
        applicationId: application.id,
        category: "SECTION_B",
        activityType: "Technical Activity",
        description: JSON.stringify(item),
        fileUrl: "pending",
        marksAwarded: 0,
      })
    })

    // Section B: Online Courses
    body.onlineCourses?.forEach((item: any) => {
      certificatesToCreate.push({
        applicationId: application.id,
        category: "SECTION_B",
        activityType: "Online Course",
        description: JSON.stringify(item),
        fileUrl: "pending",
        marksAwarded: 0,
      })
    })

    // Section B: Startups
    body.startups?.forEach((item: any) => {
      certificatesToCreate.push({
        applicationId: application.id,
        category: "SECTION_B",
        activityType: "Startup",
        description: JSON.stringify(item),
        fileUrl: "pending",
        marksAwarded: 0,
      })
    })

    // Section B: Memberships
    body.memberships?.forEach((item: any) => {
      certificatesToCreate.push({
        applicationId: application.id,
        category: "SECTION_B",
        activityType: "Membership",
        description: JSON.stringify(item),
        fileUrl: "pending",
        marksAwarded: 0,
      })
    })

    // Section C: Sports
    body.sports?.forEach((item: any) => {
      certificatesToCreate.push({
        applicationId: application.id,
        category: "SECTION_C",
        activityType: "Sports",
        description: JSON.stringify(item),
        fileUrl: "pending",
        marksAwarded: 0,
      })
    })

    // Section C: Cultural
    body.cultural?.forEach((item: any) => {
      certificatesToCreate.push({
        applicationId: application.id,
        category: "SECTION_C",
        activityType: "Cultural",
        description: JSON.stringify(item),
        fileUrl: "pending",
        marksAwarded: 0,
      })
    })

    // Section C: NCC
    if (body.ncc && (body.ncc.achievement || body.ncc.details)) {
      certificatesToCreate.push({
        applicationId: application.id,
        category: "SECTION_C",
        activityType: "NCC",
        description: JSON.stringify(body.ncc),
        fileUrl: "pending",
        marksAwarded: 0,
      })
    }

    // Section C: NSS
    body.nss?.forEach((item: any) => {
      certificatesToCreate.push({
        applicationId: application.id,
        category: "SECTION_C",
        activityType: "NSS",
        description: JSON.stringify(item),
        fileUrl: "pending",
        marksAwarded: 0,
      })
    })

    // Section C: SDG
    body.sdg?.forEach((item: any) => {
      certificatesToCreate.push({
        applicationId: application.id,
        category: "SECTION_C",
        activityType: "SDG",
        description: JSON.stringify(item),
        fileUrl: "pending",
        marksAwarded: 0,
      })
    })

    // Create all certificates
    if (certificatesToCreate.length > 0) {
      await prisma.certificate.createMany({
        data: certificatesToCreate,
      })
    }

    // Create status history entry
    await prisma.statusHistory.create({
      data: {
        applicationId: application.id,
        status: "SUBMITTED",
        changedBy: session.user.id,
        comments: "Application submitted by student",
      },
    })

    return NextResponse.json({
      success: true,
      applicationNo: application.applicationNo,
      message: "Application submitted successfully",
    })
    
  } catch (error) {
    console.error("Error creating application:", error)
    return NextResponse.json(
      { error: "Failed to submit application" },
      { status: 500 }
    )
  }
}

// GET - Fetch student's applications
export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    let applications

    if (session.user.role === "STUDENT") {
      const student = await prisma.student.findUnique({
        where: { userId: session.user.id },
      })

      if (!student) {
        return NextResponse.json({ error: "Student not found" }, { status: 404 })
      }

      applications = await prisma.application.findMany({
        where: { studentId: student.id },
        orderBy: { submittedAt: "desc" },
        include: {
          mentor: {
            include: {
              user: {
                select: { name: true },
              },
            },
          },
          certificates: true,
        },
      })
    } else if (session.user.role === "MENTOR") {
      const mentor = await prisma.mentor.findUnique({
        where: { userId: session.user.id },
      })

      if (!mentor) {
        return NextResponse.json({ error: "Mentor not found" }, { status: 404 })
      }

      applications = await prisma.application.findMany({
        where: { mentorId: mentor.id },
        orderBy: { submittedAt: "desc" },
        include: {
          student: {
            include: {
              user: {
                select: { name: true, urn: true },
              },
            },
          },
          certificates: true,
        },
      })
    } else {
      // DEAN or ADMIN - fetch all
      applications = await prisma.application.findMany({
        orderBy: { submittedAt: "desc" },
        include: {
          student: {
            include: {
              user: {
                select: { name: true, urn: true },
              },
            },
          },
          mentor: {
            include: {
              user: {
                select: { name: true },
              },
            },
          },
          certificates: true,
        },
      })
    }

    return NextResponse.json(applications)
    
  } catch (error) {
    console.error("Error fetching applications:", error)
    return NextResponse.json(
      { error: "Failed to fetch applications" },
      { status: 500 }
    )
  }
}
