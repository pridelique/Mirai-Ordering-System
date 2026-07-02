import Navbar from "@/components/Navbar"
import { Geist } from "next/font/google"
import { Poppins } from "next/font/google"
import { Inter } from "next/font/google"
import { Manrope } from "next/font/google"
import type { ReactNode } from "react"
import { SessionProvider } from "next-auth/react"
import { CartProvider } from "@/app/context/CartContext"
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'

import "../globals.css"

const geist = Geist({
  subsets: ["latin"],
})
const poppins = Poppins({ subsets: ["latin"], weight: ["400","600"] })
const inter = Inter({ subsets: ["latin"] })
const manrope = Manrope({ subsets: ["latin"] })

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
      <body className={manrope.className}>
        <SessionProvider>
          <CartProvider>
            <NextIntlClientProvider messages={messages}>
              <Navbar />
              <main className="p-0">
                {children}
              </main>
            </NextIntlClientProvider>
          </CartProvider>
        </SessionProvider>
      </body>
    </html>
  )
}