import type { NextAuthConfig } from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { prismaAuth } from './lib/prisma-auth'
import bcrypt from 'bcryptjs'

export default {
  providers: [
    Credentials({
      credentials: {
        urn: { label: "URN", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        console.log('🔐 Login attempt:', { urn: credentials?.urn })
        
        if (!credentials?.urn || !credentials?.password) {
          console.log('❌ Missing credentials')
          return null
        }

        try {
          const user = await prismaAuth.user.findUnique({
            where: { urn: credentials.urn as string },
            include: {
              student: {
                include: {
                  mentor: {
                    include: {
                      user: true
                    }
                  }
                }
              },
              mentor: true
            }
          })

          console.log('👤 User found:', user ? 'Yes' : 'No')

          if (!user) {
            console.log('❌ User not found')
            return null
          }

          const isPasswordValid = await bcrypt.compare(
            credentials.password as string,
            user.password
          )

          console.log('🔑 Password valid:', isPasswordValid)

          if (!isPasswordValid) {
            console.log('❌ Invalid password')
            return null
          }

          console.log('✅ Login successful for:', user.name)

          return {
            id: user.id,
            urn: user.urn,
            name: user.name,
            email: user.email || undefined,
            role: user.role,
            studentId: user.student?.id,
            mentorId: user.mentor?.id
          }
        } catch (error) {
          console.error('❌ Auth error:', error)
          return null
        }
      }
    })
  ],
} satisfies NextAuthConfig
