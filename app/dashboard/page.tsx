import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function DashboardPage() {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  // Redirect based on role
  switch (session.user.role) {
    case "STUDENT":
      redirect("/student/dashboard")
    case "MENTOR":
      redirect("/mentor/dashboard")
    case "DEAN":
      redirect("/dean/dashboard")
    case "ADMIN":
      redirect("/admin/dashboard")
    default:
      redirect("/login")
  }

  return null
}
