import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, urn, crn, branch, department, section, mentorId, password } = body

    // Validate required fields
    if (!name || !urn || !crn || !branch || !department || !section || !mentorId || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      )
    }

    // Check if URN already exists
    const existingUser = await prisma.user.findUnique({
      where: { urn }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: "URN already registered" },
        { status: 400 }
      )
    }

    // Check if mentor exists
    const mentor = await prisma.mentor.findUnique({
      where: { id: mentorId }
    })

    if (!mentor) {
      return NextResponse.json(
        { error: "Invalid mentor selected" },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user and student in a transaction
    const user = await prisma.user.create({
      data: {
        urn,
        name,
        password: hashedPassword,
        role: "STUDENT",
        student: {
          create: {
            urn,
            crn,
            branch,
            department,
            section,
            mentorId
          }
        }
      },
      include: {
        student: true
      }
    })

    return NextResponse.json(
      { 
        message: "Registration successful",
        user: {
          id: user.id,
          urn: user.urn,
          name: user.name,
          role: user.role
        }
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json(
      { error: "Registration failed" },
      { status: 500 }
    )
  }
}
