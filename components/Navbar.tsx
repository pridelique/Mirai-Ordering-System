"use client"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-gray-900">
      <nav className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">

        {/* 🔹 LEFT: Logo */}
        <div className="flex items-center gap-3">
          <Link href="/">
            <Image src="/logo.png" alt="logo" width={60} height={50}/>
          </Link>
          <span className="ml-2 text-white font-bold text-lg">
            Mirai
          </span>
        </div>

        {/* 🔹 CENTER: Menu */}
        <div className="hidden lg:flex gap-10 text-white">

          {/* Dropdown */}
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="hover:text-gray-300"
            >
              Product ▼
            </button>

            {open && (
              <div className="absolute bg-gray-800 p-4 rounded-xl mt-2 w-48">
                <a href="#" className="block py-1 hover:text-gray-300">Analytics</a>
                <a href="#" className="block py-1 hover:text-gray-300">Engagement</a>
                <a href="#" className="block py-1 hover:text-gray-300">Security</a>
              </div>
            )}
          </div>

          <a href="#" className="hover:text-gray-300">Features</a>
          <a href="#" className="hover:text-gray-300">Marketplace</a>
          <a href="#" className="hover:text-gray-300">Company</a>
        </div>

        {/* 🔹 RIGHT: Login */}
        <div className="text-white">
          <a href="#" className="hover:text-gray-300">
            Log in →
          </a>
        </div>

      </nav>
    </header>
  )
}