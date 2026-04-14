import Navbar from "@/components/Navbar"
import { Geist } from "next/font/google"

import "./globals.css"
const geist = Geist({
  subsets: ["latin"],
})
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={geist.className}>

        <Navbar />

        <main className="p-6">
          {children}
        </main>

      </body>
    </html>
  )
}