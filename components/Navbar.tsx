"use client"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 w-full bg-gray-900 font-bold text-[10px] tracking-tight z-50 border-b border-gray-600">
      <nav className="mx-auto max-w-7xl py-4 flex items-center justify-between">

        {/* 🔹 LEFT: Logo */}
        <div className="flex items-center px-5">
          <a href="#about">
            <Image src="/logo.png" alt="logo" width={30} height={23} className="invert"/>
          </a>
        </div>

        {/* 🔹 CENTER: Menu */}
        <div className="hidden sm:flex gap-9 text-white">

          <a href="#about" className="hover:text-gray-300">About</a>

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
                <a href="#product" className="block py-1 hover:text-gray-300">Search</a>
                <a href="#yarn" className="mt-3 block py-1 hover:text-gray-300">เส้นด้าย (Yarn)</a>
                <a href="#fabric" className="block py-1 hover:text-gray-300">ผ้าทอ / ผ้าถัก (Fabric)</a>
                <a href="#clothing" className="block py-1 hover:text-gray-300">ตัดเย็บเสื้อผ้า (Clothing)</a>
              </div>
            )}
          </div>

          <a href="#footer" className="hover:text-gray-300">Contact</a>
          <a href="#" className="hover:text-gray-300">History</a>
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