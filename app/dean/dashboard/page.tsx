import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import DeanDashboardClient from "./client"

export default async function DeanDashboard() {
  const session = await auth()

  if (!session || session.user.role !== "DEAN") {
    redirect("/login")
  }

  // Fetch all applications that are forwarded to dean
  const applications = await prisma.application.findMany({
    where: {
      OR: [
        { status: "FORWARDED_TO_DEAN" },
        { status: "APPROVED" },
        { status: "REJECTED_BY_DEAN" },
      ],
    },
    orderBy: { mentorReviewedAt: "desc" },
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

  return <DeanDashboardClient session={session} applications={applications} />
}
