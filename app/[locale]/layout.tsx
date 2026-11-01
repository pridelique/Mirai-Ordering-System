import Navbar from "@/components/Navbar"
import { Inter, Young_Serif, Mitr, Prompt } from "next/font/google"
import type { ReactNode } from "react"
import { SessionProvider } from "next-auth/react"
import { CartProvider } from "@/app/context/CartContext"
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import ChatWidget from "@/components/ChatWidget"

import "../globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-latin",
})

const plexThai = Prompt({
  subsets: ["thai"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-thai",
})

const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display-latin",
})

const mitr = Mitr({
  subsets: ["thai"],
  weight: ["400", "500", "600"],
  variable: "--font-heading-thai",
})

export default async function RootLayout({
  children,
  params
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={`${inter.variable} ${plexThai.variable} ${youngSerif.variable} ${mitr.variable} font-sans bg-paper text-ink`} style={{ fontFamily: "var(--font-latin), var(--font-thai), sans-serif" }}>        <SessionProvider>
          <CartProvider>
            <NextIntlClientProvider messages={messages}>
              <Navbar />
              <main>
                {children}
              </main>
              <ChatWidget />
            </NextIntlClientProvider>
          </CartProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
