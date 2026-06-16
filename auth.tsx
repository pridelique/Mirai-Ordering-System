import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {

        const adminEmail = "admin@test.com"
        const adminPassword = "password123"

        if (credentials?.email === adminEmail && credentials?.password === adminPassword) {

          return { id: "1", name: "Admin Mirai", email: adminEmail }
        }
        

        return null
      }
    })
  ],
  pages: {
    signIn: "/login", 
  }
})