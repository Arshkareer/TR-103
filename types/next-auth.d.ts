import NextAuth from "next-auth"

declare module "next-auth" {
  interface User {
    id: string
    urn: string
    role: string
    studentId?: string
    mentorId?: string
  }

  interface Session {
    user: {
      id: string
      urn: string
      name: string
      email?: string
      role: string
      studentId?: string
      mentorId?: string
    }
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    urn: string
    role: string
    studentId?: string
    mentorId?: string
  }
}
