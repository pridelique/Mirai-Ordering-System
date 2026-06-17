import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

const SHEET_ID = '1UJMYNqMcfV0TiH0oR5EOdM49pVS4jS3D_CSv3Hua1Bc';
const TAB_NAME = 'Users';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          const checkUrl = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${TAB_NAME}`;
          const res = await fetch(checkUrl, { cache: 'no-store' }); 
          const text = await res.text();
          
          const jsonData = JSON.parse(text.substring(47, text.length - 2));
          const rows = jsonData.table.rows;


          const matchedUserRow = rows.find((row: any) => row.c[1]?.v === credentials.email);

          if (!matchedUserRow) {
            return null;
          }

          const dbName = matchedUserRow.c[0]?.v;
          const dbEmail = matchedUserRow.c[1]?.v;

          const dbPassword = matchedUserRow.c[2]?.v ? matchedUserRow.c[2]?.v.toString() : "";

          if (credentials.password === dbPassword) {
            return {
              id: dbEmail,
              name: dbName,
              email: dbEmail,
            };
          }

          return null;

        } catch (error) {
          console.error("Login Auth Error:", error);
          return null;
        }
      }
    })
  ],
  pages: {
    signIn: '/login',
  }
})