import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    
    if (!session || session.user.role !== "MENTOR") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Await params in Next.js 15+
    const { id } = await params

    const body = await request.json()
    const {
      sectionDMarks,
      sectionDComments,
      sectionEMarks,
      sectionEComments,
      mentorComments,
      status,
    } = body

    // Validate marks
    if (sectionDMarks > 15 || sectionEMarks > 15) {
      return NextResponse.json(
        { error: "Section D and E marks cannot exceed 15 each" },
        { status: 400 }
      )
    }

    if (sectionDMarks < 0 || sectionEMarks < 0) {
      return NextResponse.json(
        { error: "Marks cannot be negative" },
        { status: 400 }
      )
    }

    // Fetch application to verify ownership
    const application = await prisma.application.findUnique({
      where: { id },
      include: { student: true },
    })

    if (!application) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 })
    }

    // Verify this mentor owns this application
    const mentor = await prisma.mentor.findUnique({
      where: { userId: session.user.id },
    })

    if (!mentor || application.student.mentorId !== mentor.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    // Calculate total marks
    // Section A is already in application.totalMarks calculation
    // We need to add Section D and E
    const totalMarks = application.totalMarks + sectionDMarks + sectionEMarks

    // Update application
    const updated = await prisma.application.update({
      where: { id },
      data: {
        totalMarks,
        status,
        mentorComments,
        mentorReviewedAt: new Date(),
      },
    })

    // Create status history entry
    await prisma.statusHistory.create({
      data: {
        applicationId: application.id,
        status,
        changedBy: session.user.id,
        comments: `Mentor ${status === "APPROVED" ? "approved" : "rejected"} application. Section D: ${sectionDMarks}/15, Section E: ${sectionEMarks}/15. ${mentorComments || ""}`,
      },
    })

    // Store Section D and E marks as special certificates
    await prisma.certificate.createMany({
      data: [
        {
          applicationId: application.id,
          category: "SECTION_D",
          activityType: "Continuous Evaluation",
          description: sectionDComments || "Attendance and participation marks",
          fileUrl: "N/A",
          marksAwarded: sectionDMarks,
        },
        {
          applicationId: application.id,
          category: "SECTION_E",
          activityType: "Aptitude/Competitive Exam",
          description: sectionEComments || "Aptitude/exam performance marks",
          fileUrl: "N/A",
          marksAwarded: sectionEMarks,
        },
      ],
    })

    return NextResponse.json({
      success: true,
      application: updated,
      message: `Application ${status === "APPROVED" ? "approved" : "rejected"} successfully`,
    })
  } catch (error) {
    console.error("Error reviewing application:", error)
    return NextResponse.json(
      { error: "Failed to review application" },
      { status: 500 }
    )
  }
}
