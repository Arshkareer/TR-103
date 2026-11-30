import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import MentorDashboardClient from "./client"

export default async function MentorDashboard() {
  const session = await auth()

  if (!session || session.user.role !== "MENTOR") {
    redirect("/login")
  }

  // Fetch mentor with applications
  const mentor = await prisma.mentor.findUnique({
    where: { userId: session.user.id },
    include: {
      applications: {
        orderBy: { submittedAt: "desc" },
        include: {
          student: {
            include: {
              user: {
                select: { name: true, urn: true },
              },
            },
          },
        },
      },
    },
  })

  if (!mentor) {
    redirect("/login")
  }

  return <MentorDashboardClient session={session} mentor={mentor} />
}
