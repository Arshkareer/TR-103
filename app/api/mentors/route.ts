import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const mentors = await prisma.mentor.findMany({
      include: {
        user: {
          select: {
            name: true,
            email: true
          }
        }
      },
      orderBy: {
        user: {
          name: 'asc'
        }
      }
    })

    const formattedMentors = mentors.map((mentor: any) => ({
      id: mentor.id,
      name: mentor.user.name,
      department: mentor.department,
      employeeId: mentor.employeeId
    }))

    return NextResponse.json(formattedMentors)
  } catch (error) {
    console.error("Error fetching mentors:", error)
    return NextResponse.json(
      { error: "Failed to fetch mentors" },
      { status: 500 }
    )
  }
}
