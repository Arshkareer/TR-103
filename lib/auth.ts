import NextAuth from "next-auth"
import authConfig from "@/auth.config"

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.urn = user.urn
        token.role = user.role
        token.studentId = user.studentId
        token.mentorId = user.mentorId
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.urn = token.urn as string
        session.user.role = token.role as string
        session.user.studentId = token.studentId as string | undefined
        session.user.mentorId = token.mentorId as string | undefined
      }
      return session
    }
  },
  pages: {
    signIn: "/login",
  },
  trustHost: true,
})
