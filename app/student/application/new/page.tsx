import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import ApplicationFormClient from "./client"

export default async function NewApplicationPage() {
  const session = await auth()

  if (!session || session.user.role !== "STUDENT") {
    redirect("/login")
  }

  return <ApplicationFormClient session={session} />
}
