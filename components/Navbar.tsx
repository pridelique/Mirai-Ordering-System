"use client"
import Image from "next/image"
import { useState } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-gray-900 font-bold text-[10px] tracking-tight z-50 border-b border-gray-600">
        <nav className="mx-auto max-w-7xl py-4 flex items-center justify-between">

          {/* LEFT */}
          <div className="flex items-center px-5">
            <a href="#about">
              <Image src="/logo.png" alt="logo" width={30} height={23} className="invert"/>
            </a>
          </div>

          {/* CENTER (desktop only) */}
          <div className="hidden sm:flex gap-9 text-white">

            <a href="#about" className="hover:text-gray-300">About</a>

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
                  <a href="#yarn" className="mt-3 block py-1 hover:text-gray-300">เส้นด้าย</a>
                  <a href="#fabric" className="block py-1 hover:text-gray-300">ผ้าทอ</a>
                  <a href="#clothing" className="block py-1 hover:text-gray-300">เสื้อผ้า</a>
                </div>
              )}
            </div>

            <a href="#footer" className="hover:text-gray-300">Contact</a>
            <a href="#" className="hover:text-gray-300">History</a>
          </div>

          {/* RIGHT */}
          <div className="text-white px-5">

            {/* desktop */}
            <a href="#" className="hidden sm:block hover:text-gray-300">
              Log in →
            </a>

            {/* mobile hamburger */}
            <button
              onClick={() => setMenuOpen(true)}
              className="sm:hidden text-xl"
            >
              ☰
            </button>

          </div>

        </nav>
      </header>

      {/* 🔥 Sidebar (mobile) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">

          {/* overlay */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMenuOpen(false)}
          />

          {/* sidebar */}
          <div className="relative ml-auto w-64 bg-gray-900 h-full p-6 text-white space-y-5">

            <button
              onClick={() => setMenuOpen(false)}
              className="text-right w-full"
            >
              ✕
            </button>

            <div className="space-y-2">
              <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
              <a href="#product" onClick={() => setMenuOpen(false)}>Search</a>
              <a href="#yarn" onClick={() => setMenuOpen(false)}>เส้นด้าย</a>
              <a href="#fabric" onClick={() => setMenuOpen(false)}>ผ้าทอ</a>
              <a href="#clothing" onClick={() => setMenuOpen(false)}>เสื้อผ้า</a>
              <a href="#footer" onClick={() => setMenuOpen(false)}>Contact</a>
              <a href="#" onClick={() => setMenuOpen(false)}>History</a>
            </div>

          </div>
        </div>
      )}
    </>
  )
}