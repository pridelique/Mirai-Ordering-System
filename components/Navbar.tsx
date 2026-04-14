"use client"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-gray-900 font-bold text-[10px] tracking-tight">
      <nav className="mx-auto max-w-7xl py-5 flex items-center justify-between">

        {/* 🔹 LEFT: Logo */}
        <div className="flex items-center px-5">
          <Link href="/">
            <Image src="/logo.png" alt="logo" width={30} height={23} className="invert"/>
          </Link>
        </div>

        {/* 🔹 CENTER: Menu */}
        <div className="hidden md:flex gap-7 text-white">

          {/* Dropdown */}
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="hover:text-gray-300"
            >
              Product ▼
            </button>

            {open && (
              <div className="absolute bg-gray-800 p-4 rounded-xl mt-2 w-48 font-medium">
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
        <div className="text-white px-5">
          <a href="#" className="hover:text-gray-300">
            Log in →
          </a>
        </div>

      </nav>
    </header>
  )
}