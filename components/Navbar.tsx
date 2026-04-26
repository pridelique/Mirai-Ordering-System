"use client"

import Image from "next/image"
import { useState } from "react"
import Link from "next/link"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileProductOpen, setMobileProductOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-gray-900 font-bold text-[10px] tracking-tight z-50 border-b border-gray-600">
        <nav className="mx-auto max-w-7xl py-4 flex items-center justify-between">

          {/* LEFT */}
          <div className="flex items-center px-5">
            <a href="#about">
              <Image
                src="/logo.png"
                alt="logo"
                width={30}
                height={23}
                className="invert"
              />
            </a>
          </div>

          {/* CENTER (desktop only) */}
          <div className="hidden sm:flex gap-9 text-white">
            <a href="#about" className="hover:text-gray-300">
              About
            </a>

            <div className="relative">
              <button
                onClick={() => setOpen(!open)}
                className="hover:text-gray-300"
              >
                Product ▼
              </button>

              {open && (
                <div className="border border-gray-600 absolute bg-gray-800 p-4 rounded-xl mt-2 w-48 font-medium">
                  <a href="#product" className="block py-1 hover:text-gray-300">
                    Search
                  </a>
                  <a href="#yarn" className="mt-3 block py-1 hover:text-gray-300">
                    เส้นด้าย
                  </a>
                  <a href="#fabric" className="block py-1 hover:text-gray-300">
                    ผ้าทอ
                  </a>
                  <a href="#clothing" className="block py-1 hover:text-gray-300">
                    เสื้อผ้า
                  </a>
                </div>
              )}
            </div>

            <a href="#footer" className="hover:text-gray-300">
              Contact
            </a>
            
            <Link href="/cart" className="hover:text-gray-300">
              Cart
            </Link>

            <a href="#" className="hover:text-gray-300">
              History
            </a>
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
              className="sm:hidden flex flex-col justify-center gap-1"
            >
              <span className="block w-4 h-[1.5px] bg-white"></span>
              <span className="block w-4 h-[1.5px] bg-white"></span>
              <span className="block w-4 h-[1.5px] bg-white"></span>
            </button>
          </div>
        </nav>
      </header>

      {/* Sidebar (mobile) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">

          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMenuOpen(false)}
          />

          <div className="relative ml-auto w-64 bg-gray-800 border-l border-gray-600 h-full pt-3 pl-1 pr-1 text-white">

            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-4 right-6 text-md"
            >
              ✕
            </button>

            <div className="mt-12 border-t border-b border-gray-600 pt-6 pb-6 mb-6 space-y-2">

              <a
                href="#about"
                className="block text-xs font-semibold text-white py-2 rounded-lg hover:bg-gray-700 transition"
                onClick={() => setMenuOpen(false)}
              >
                <p className="ml-6">About</p>
              </a>

              {/* Product dropdown */}
              <div>
                <button
                  onClick={() => setMobileProductOpen(!mobileProductOpen)}
                  className="w-full text-left block text-xs font-semibold text-white py-2 rounded-lg hover:bg-gray-700 transition"
                >
                  <p className="ml-6">Product</p>
                </button>

                {mobileProductOpen && (
                  <div className="mt-1 space-y-0 text-[10px] text-gray-300">
                    <a
                      href="#product"
                      onClick={() => setMenuOpen(false)}
                      className="block hover:text-gray-400 ml-8"
                    >
                      - ค้นหา (Search)
                    </a>

                    <a
                      href="#yarn"
                      onClick={() => setMenuOpen(false)}
                      className="block hover:text-gray-400 ml-8"
                    >
                      - เส้นด้าย (Yarn)
                    </a>

                    <a
                      href="#fabric"
                      onClick={() => setMenuOpen(false)}
                      className="block hover:text-gray-400 ml-8"
                    >
                      - ผ้าทอ / ผ้าถัก (Fabric)
                    </a>

                    <a
                      href="#clothing"
                      onClick={() => setMenuOpen(false)}
                      className="block hover:text-gray-400 ml-8"
                    >
                      - เสื้อผ้า (Clothing)
                    </a>
                  </div>
                )}
              </div>

              <a
                href="#footer"
                className="block text-xs font-semibold text-white py-2 rounded-lg hover:bg-gray-700 transition"
                onClick={() => setMenuOpen(false)}
              >
                <p className="ml-6">Contact</p>
              </a>
              
              <Link
                href="/cart"
                className="block text-xs font-semibold text-white py-2 rounded-lg hover:bg-gray-700 transition"
                onClick={() => setMenuOpen(false)}
              >
                <p className="ml-6">Cart</p>
              </Link>

              <a
                href="#"
                className="block text-xs font-semibold text-white py-2 rounded-lg hover:bg-gray-700 transition"
                onClick={() => setMenuOpen(false)}
              >
                <p className="ml-6">History</p>
              </a>
            </div>

            <a
              href="#"
              className="block text-xs font-semibold text-white py-2 rounded-lg hover:bg-gray-700 transition"
              onClick={() => setMenuOpen(false)}
            >
              <p className="ml-6">Log in</p>
            </a>

          </div>
        </div>
      )}
    </>
  )
}