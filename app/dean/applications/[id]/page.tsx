import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import DeanReviewClient from "./client"

export default async function DeanApplicationPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth()

  if (!session || session.user.role !== "DEAN") {
    redirect("/login")
  }

  // Await params in Next.js 15+
  const { id } = await params

  // Fetch application with all details
  const application = await prisma.application.findUnique({
    where: { id },
    include: {
      student: {
        include: {
          user: {
            select: {
              name: true,
              urn: true,
            },
          },
        },
      },
      mentor: {
        include: {
          user: {
            select: {
              name: true,
              urn: true,
            },
          },
        },
      },
      certificates: {
        orderBy: { createdAt: "asc" },
      },
      statusHistory: {
        orderBy: { createdAt: "desc" },
        include: {
          changedByUser: {
            select: {
              name: true,
              role: true,
            },
          },
        },
      },
    },
  })

  if (!application) {
    redirect("/dean/dashboard")
  }

  // Verify application is forwarded to dean and not yet reviewed
  if (application.status !== "FORWARDED_TO_DEAN") {
    redirect("/dean/dashboard")
  }

  return <DeanReviewClient application={application} session={session} />
}
