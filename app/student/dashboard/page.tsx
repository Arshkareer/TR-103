import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import StudentDashboardClient from "./client"

export default async function StudentDashboard() {
  const session = await auth()

  if (!session || session.user.role !== "STUDENT") {
    redirect("/login")
  }

  // Fetch student with applications
  const student = await prisma.student.findUnique({
    where: { userId: session.user.id },
    include: {
      mentor: {
        include: {
          user: {
            select: { name: true },
          },
        },
      },
      applications: {
        orderBy: { submittedAt: "desc" },
        take: 5,
      },
    },
  })

  if (!student) {
    redirect("/login")
  }

  return <StudentDashboardClient session={session} student={student} />
}
