import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import MentorReviewClient from "./client"

export default async function MentorApplicationReviewPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const session = await auth()
  
  if (!session || session.user.role !== "MENTOR") {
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
            select: { name: true, urn: true },
          },
          mentor: {
            include: {
              user: {
                select: { name: true },
              },
            },
          },
        },
      },
      certificates: {
        orderBy: { createdAt: "asc" },
      },
      statusHistory: {
        orderBy: { createdAt: "desc" },
      },
    },
  })

  if (!application) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Application Not Found</h1>
          <p className="text-gray-600 mb-4">The application you're looking for doesn't exist.</p>
          <a href="/mentor/dashboard" className="text-blue-600 hover:text-blue-800">
            ← Back to Dashboard
          </a>
        </div>
      </div>
    )
  }

  // Verify this application belongs to this mentor's students
  const mentor = await prisma.mentor.findUnique({
    where: { userId: session.user.id },
  })

  if (!mentor || application.student.mentorId !== mentor.id) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Unauthorized</h1>
          <p className="text-gray-600 mb-4">This application is not assigned to you.</p>
          <a href="/mentor/dashboard" className="text-blue-600 hover:text-blue-800">
            ← Back to Dashboard
          </a>
        </div>
      </div>
    )
  }

  return <MentorReviewClient application={application} mentor={session.user} />
}
