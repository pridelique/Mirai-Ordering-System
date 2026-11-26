import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { supabaseAdmin } from "@/app/lib/supabase-server"
import bcrypt from "bcryptjs"

const MAX_ATTEMPTS = 5
const WINDOW_MS = 15 * 60 * 1000
const loginAttempts = new Map<string, { count: number; firstAttempt: number }>()

function isRateLimited(key: string): boolean {
  const record = loginAttempts.get(key)
  if (!record) return false
  if (Date.now() - record.firstAttempt > WINDOW_MS) {
    loginAttempts.delete(key)
    return false
  }
  return record.count >= MAX_ATTEMPTS
}

function recordFailure(key: string): void {
  const record = loginAttempts.get(key)
  if (!record || Date.now() - record.firstAttempt > WINDOW_MS) {
    loginAttempts.set(key, { count: 1, firstAttempt: Date.now() })
  } else {
    record.count += 1
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        try {
          const creds = credentials instanceof FormData 
            ? Object.fromEntries(credentials) 
            : credentials;

          const email = creds?.email as string;
          const password = creds?.password as string;

          if (!email || !password) {
            console.log("Authorize Status: Missing email or password input.");
            return null;
          }

          if (isRateLimited(email)) {
            console.log("Authorize Status: Too many attempts, temporarily locked.");
            return null;
          }

          const { data: user, error } = await supabaseAdmin
            .from("users")
            .select("*")
            .eq("email", email)
            .maybeSingle();

          if (error || !user) {
            recordFailure(email);
            console.log("Authorize Status: User not found in Supabase.");
            return null;
          }

          const isValidPassword = await bcrypt.compare(
            password,
            user.password
          );

          if (!isValidPassword) {
            recordFailure(email);
            console.log("Authorize Status: Password mismatch.");
            return null;
          }

          loginAttempts.delete(email);

          return {
            id: user.id.toString(),
            name: user.name,
            email: user.email,
            phone: user.phone || "",
            address: user.address || "",
            role: user.role || "user"
          };

        } catch (error) {
          console.error("Login Auth Error via Supabase:", error);
          return null;
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.name = user.name;
        token.phone = (user as any).phone;
        token.address = (user as any).address;
        token.role = (user as any).role;
      }
      if (trigger === "update" && session?.user) {
        if (session.user.name !== undefined) token.name = session.user.name;
        if (session.user.phone !== undefined) token.phone = session.user.phone;
        if (session.user.address !== undefined) token.address = session.user.address;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.name = token.name as string;
        (session.user as any).phone = token.phone as string;
        (session.user as any).address = token.address as string;
        (session.user as any).role = token.role as string;
      }
      return session;
    }
  },
  pages: {
    signIn: '/login',
  }
})