import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()

    if (!session || session.user.role !== "DEAN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Await params in Next.js 15+
    const { id } = await params

    const body = await request.json()
    const { status, deanComments } = body

    // Validate status
    if (status !== "APPROVED" && status !== "REJECTED_BY_DEAN") {
      return NextResponse.json(
        { error: "Invalid status. Must be APPROVED or REJECTED_BY_DEAN" },
        { status: 400 }
      )
    }

    // Validate comments
    if (!deanComments || !deanComments.trim()) {
      return NextResponse.json(
        { error: "Dean comments are required" },
        { status: 400 }
      )
    }

    // Fetch application
    const application = await prisma.application.findUnique({
      where: { id },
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
      },
    })

    if (!application) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 })
    }

    // Verify application is in correct state (forwarded to dean by mentor)
    if (application.status !== "FORWARDED_TO_DEAN") {
      return NextResponse.json(
        { error: "Application must be forwarded to dean by mentor first" },
        { status: 400 }
      )
    }

    // Update application with dean's decision
    const updated = await prisma.application.update({
      where: { id },
      data: {
        status,
        deanComments,
        deanReviewedAt: new Date(),
      },
    })

    // Create status history entry
    await prisma.statusHistory.create({
      data: {
        applicationId: application.id,
        status,
        changedBy: session.user.id,
        comments: `Dean ${status === "APPROVED" ? "finally approved" : "rejected"} application. ${deanComments}`,
      },
    })

    return NextResponse.json({
      success: true,
      application: updated,
      message: `Application ${status === "APPROVED" ? "finally approved" : "rejected by dean"} successfully`,
    })
  } catch (error) {
    console.error("Error in dean review:", error)
    return NextResponse.json(
      { error: "Failed to process dean review" },
      { status: 500 }
    )
  }
}
