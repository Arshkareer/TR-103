"use server"

import { signIn } from "@/lib/auth"
import { AuthError } from "next-auth"

export async function authenticate(formData: FormData) {
  try {
    await signIn("credentials", {
      urn: formData.get("urn") as string,
      password: formData.get("password") as string,
      redirect: false,
    })
    return { success: true }
  } catch (error) {
    if (error instanceof AuthError) {
      return { success: false, error: "Invalid URN or password" }
    }
    return { success: false, error: "Login failed. Please try again." }
  }
}
