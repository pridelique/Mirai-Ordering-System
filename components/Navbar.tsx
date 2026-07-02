"use client"

import Image from "next/image"
import { useState } from "react"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import EditProfileModal from "@/components/EditProfileModal"
import LanguageSwitcher from "@/components/LanguageSwitcher" 
import { useTranslations } from "next-intl"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileProductOpen, setMobileProductOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const { data: session, status } = useSession()
  const t = useTranslations("Navbar")

  if (status === "loading") return <div>{t("loading")}</div>

  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-gray-900 font-bold text-[10px] tracking-tight z-50 border-b border-gray-600">
        <nav className="mx-auto max-w-7xl py-4 flex items-center justify-between">
          <div className="flex-1 flex items-center gap-4 px-5">
            <Link href="/#about" className="shrink-0">
              <Image
                src="/logo.png"
                alt="logo"
                width={30}
                height={23}
                className="invert"
              />
            </Link>
            
            {session && (
              <span className="text-white text-[10px] truncate sm:max-w-none">
                {t("hello")}, {session.user?.name}
              </span>
            )}
          </div>

          <div className="hidden sm:flex items-center gap-9 text-white">
            <Link href="/#about" className="hover:text-gray-300">
              {t("menu.about")}
            </Link>

            <div className="relative">
              <button
                onClick={() => setOpen(!open)}
                className="hover:text-gray-300"
              >
                {t("menu.product")}
              </button>

              {open && (
                <div className="border border-gray-600 absolute bg-gray-800  p-4 rounded-xl mt-2 w-48 font-medium left-1/2 -translate-x-1/2 ">
                  
                  <button
                    onClick={() => setOpen(false)}
                    className="absolute top-4 right-5 text-gray-400 hover:text-white transition font-bold text-[11px] bg-transparent border-0 cursor-pointer"
                  >
                    ✕
                  </button>

                  <Link href="/#product" className="block py-1 hover:text-gray-300" onClick={() => setOpen(false)}>
                    {t("products.search")}
                  </Link>
                  <Link href="/#yarn" className="mt-3 block py-1 hover:text-gray-300" onClick={() => setOpen(false)}>
                    {t("products.yarn")}
                  </Link>
                  <Link href="/#fabric" className="block py-1 hover:text-gray-300" onClick={() => setOpen(false)}>
                    {t("products.fabric")}
                  </Link>
                  <Link href="/#clothing" className="block py-1 hover:text-gray-300" onClick={() => setOpen(false)}>
                    {t("products.clothing")}
                  </Link>
                </div>
              )}
            </div>

            <LanguageSwitcher />
            
            <Link href="/cart" className="hover:text-gray-300">
              {t("menu.cart")}
            </Link>

            <Link href="/history" className="hover:text-gray-300">
              {t("menu.history")}
            </Link>
          </div>

          <div className="flex-1 flex justify-end text-white px-5 font-bold tracking-tight">
            <div>
              {session ? (
                <div className="hidden sm:flex items-center gap-3">
                  <button
                    onClick={() => setIsEditOpen(true)}
                    className="hover:text-gray-300 "
                  >
                    {t("auth.editProfile")}
                  </button>
                  <button 
                    onClick={() => signOut()} 
                    className="hover:text-gray-300"
                  >
                    {t("auth.logOut")}
                  </button>
                </div>
              ) : (
                <Link href="/login" className="hidden sm:block hover:text-gray-300">
                  {t("auth.logIn")}
                </Link>
              )}
            </div>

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
              <div className="pl-5 py-2 flex">
                <LanguageSwitcher />
              </div>

              <Link
                href="/#about"
                className="block text-xs font-semibold text-white py-2 rounded-lg hover:bg-gray-700 transition"
                onClick={() => setMenuOpen(false)}
              >
                <p className="ml-6">{t("menu.about")}</p>
              </Link>

              <div>
                <button
                  onClick={() => setMobileProductOpen(!mobileProductOpen)}
                  className="w-full text-left block text-xs font-semibold text-white py-2 rounded-lg hover:bg-gray-700 transition"
                >
                  <p className="ml-6">{t("menu.product_mobile")}</p>
                </button>

                {mobileProductOpen && (
                  <div className="mt-1 space-y-0 text-[10px] text-gray-300">
                    <Link
                      href="/#product"
                      onClick={() => setMenuOpen(false)}
                      className="block hover:text-gray-400 ml-8"
                    >
                      - {t("products.search")}
                    </Link>

                    <Link
                      href="/#yarn"
                      onClick={() => setMenuOpen(false)}
                      className="block hover:text-gray-400 ml-8"
                    >
                      - {t("products.yarn")}
                    </Link>

                    <Link
                      href="/#fabric"
                      onClick={() => setMenuOpen(false)}
                      className="block hover:text-gray-400 ml-8"
                    >
                      - {t("products.fabric")}
                    </Link>

                    <Link
                      href="/#clothing"
                      onClick={() => setMenuOpen(false)}
                      className="block hover:text-gray-400 ml-8"
                    >
                      - {t("products.clothing")}
                    </Link>
                  </div>
                )}
              </div>
              
              <Link
                href="/cart"
                className="block text-xs font-semibold text-white py-2 rounded-lg hover:bg-gray-700 transition"
                onClick={() => setMenuOpen(false)}
              >
                <p className="ml-6">{t("menu.cart")}</p>
              </Link>

              <Link
                href="/history"
                className="block text-xs font-semibold text-white py-2 rounded-lg hover:bg-gray-700 transition"
                onClick={() => setMenuOpen(false)}
              >
                <p className="ml-6">{t("menu.history")}</p>
              </Link>
            </div>
            
            <div className="mt-2">
              {session && (
                <div className="block text-xs font-semibold text-white py-2 rounded-lg hover:bg-gray-700 transition">
                  <button
                    onClick={() => {
                      setMenuOpen(false)
                      setIsEditOpen(true)
                    }}
                    className="ml-6 block rounded-lg hover:bg-gray-700 transition"
                  >
                    {t("auth.editProfile")}
                  </button>
                </div>
              )}
            </div>

            <div className="mt-2">
              {session ? (
                <div className="block text-xs font-semibold text-white py-2 rounded-lg hover:bg-gray-700 transition">
                  <button 
                    onClick={() => signOut()} 
                    className=" ml-6 block rounded-lg hover:bg-gray-700 transition"
                  >
                    {t("auth.logOut")}
                  </button>
                </div>
              ) : (
                <div className="block text-xs font-semibold text-white py-2 rounded-lg hover:bg-gray-700 transition">
                  <Link href="/login" className="ml-6">
                    {t("auth.logIn")}
                  </Link>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      <EditProfileModal 
        isOpen={isEditOpen} 
        onClose={() => setIsEditOpen(false)} 
      />
    </>
  )
}