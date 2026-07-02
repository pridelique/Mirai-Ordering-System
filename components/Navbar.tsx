"use client"

import Image from "next/image"
import { useState, useRef, useEffect } from "react"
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
  const dropdownRef = useRef<HTMLDivElement>(null)

  // ปิด Dropdown อัตโนมัติเมื่อคลิกนอกพื้นที่
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // ฟังก์ชันจัดการ Smooth Scroll เด้งไปยัง Section แบบนุ่มนวล
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const element = document.getElementById(targetId)
    
    if (element) {
      e.preventDefault() // หยุดการโหลดหน้าแบบปกติหากอยู่หน้าเดียวกัน
      
      // ดึงระดับความสูงของ Navbar ออก 60px เพื่อไม่ให้บังเนื้อหาตอนเลื่อนไปถึง
      const offset = 60 
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.scrollY - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      })

      setOpen(false) // ปิด dropdown บน desktop
      setMenuOpen(false) // ปิดเมนูบน mobile
    }
  }

  if (status === "loading") return <div>{t("loading")}</div>

  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-gray-900 font-bold text-[10px] tracking-tight z-50 border-b border-gray-600">
        <nav className="mx-auto max-w-7xl py-4 flex items-center justify-between">
          <div className="flex-1 flex items-center gap-4 px-5">
            <Link href="/#about" className="shrink-0" onClick={(e) => scrollToSection(e, "about")}>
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
            <Link href="/#about" className="hover:text-gray-300 transition-colors" onClick={(e) => scrollToSection(e, "about")}>
              {t("menu.about")}
            </Link>

            {/* Dropdown Desktop */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setOpen(!open)}
                className={`flex items-center gap-1 hover:text-gray-300 transition-colors focus:outline-none bg-transparent border-0 cursor-pointer font-bold text-[10px] ${open ? 'text-indigo-400 hover:text-indigo-300' : ''}`}
              >
                {t("menu.product")}
                <svg 
                  className={`w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180 text-indigo-400' : 'text-gray-400'}`} 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {open && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 bg-gray-800/95 backdrop-blur-md border border-gray-700 p-2 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200 z-50 flex flex-col gap-0.5">
                  
                  <Link 
                    href="/#product" 
                    className="flex items-center px-4 py-2.5 rounded-xl hover:bg-gray-700/60 text-gray-200 hover:text-white font-medium transition-all duration-200"
                    onClick={(e) => scrollToSection(e, "product")}
                  >
                    {t("products.search")}
                  </Link>

                  <Link 
                    href="/#yarn" 
                    className="flex items-center px-4 py-2.5 rounded-xl hover:bg-gray-700/60 text-gray-200 hover:text-white font-medium transition-all duration-200"
                    onClick={(e) => scrollToSection(e, "yarn")}
                  >
                    {t("products.yarn")}
                  </Link>

                  <Link 
                    href="/#fabric" 
                    className="flex items-center px-4 py-2.5 rounded-xl hover:bg-gray-700/60 text-gray-200 hover:text-white font-medium transition-all duration-200"
                    onClick={(e) => scrollToSection(e, "fabric")}
                  >
                    {t("products.fabric")}
                  </Link>

                  <Link 
                    href="/#clothing" 
                    className="flex items-center px-4 py-2.5 rounded-xl hover:bg-gray-700/60 text-gray-200 hover:text-white font-medium transition-all duration-200"
                    onClick={(e) => scrollToSection(e, "clothing")}
                  >
                    {t("products.clothing")}
                  </Link>

                </div>
              )}
            </div>

            <LanguageSwitcher />
            
            <Link href="/cart" className="hover:text-gray-300 transition-colors">
              {t("menu.cart")}
            </Link>

            <Link href="/history" className="hover:text-gray-300 transition-colors">
              {t("menu.history")}
            </Link>
          </div>

          <div className="flex-1 flex justify-end text-white px-5 font-bold tracking-tight">
            <div>
              {session ? (
                <div className="hidden sm:flex items-center gap-3">
                  <button
                    onClick={() => setIsEditOpen(true)}
                    className="hover:text-gray-300 transition-colors bg-transparent border-0 cursor-pointer font-bold text-[10px]"
                  >
                    {t("auth.editProfile")}
                  </button>
                  <button 
                    onClick={() => signOut()} 
                    className="hover:text-gray-300 transition-colors bg-transparent border-0 cursor-pointer font-bold text-[10px]"
                  >
                    {t("auth.logOut")}
                  </button>
                </div>
              ) : (
                <Link href="/login" className="hidden sm:block hover:text-gray-300 transition-colors">
                  {t("auth.logIn")}
                </Link>
              )}
            </div>

            <button
              onClick={() => setMenuOpen(true)}
              className="sm:hidden flex flex-col justify-center gap-1 bg-transparent border-0 cursor-pointer"
            >
              <span className="block w-4 h-[1.5px] bg-white"></span>
              <span className="block w-4 h-[1.5px] bg-white"></span>
              <span className="block w-4 h-[1.5px] bg-white"></span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Sidebar Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMenuOpen(false)}
          />

          <div className="relative ml-auto w-64 bg-gray-800 border-l border-gray-600 h-full pt-3 pl-1 pr-1 text-white shadow-2xl">
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-4 right-6 text-md bg-transparent border-0 text-white cursor-pointer"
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
                onClick={(e) => scrollToSection(e, "about")}
              >
                <p className="ml-6">{t("menu.about")}</p>
              </Link>

              {/* ส่วนที่ปรับปรุงดีไซน์รายการสินค้าใน Mobile Sidebar */}
              <div>
                <button
                  onClick={() => setMobileProductOpen(!mobileProductOpen)}
                  className="w-full text-left block text-xs font-semibold text-white py-2 rounded-lg hover:bg-gray-700 transition bg-transparent border-0 cursor-pointer"
                >
                  <p className="ml-6 flex items-center justify-between pr-6">
                    {t("menu.product_mobile")}
                    <svg className={`w-3 h-3 transition-transform duration-200 ${mobileProductOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </p>
                </button>

                {mobileProductOpen && (
                  <div className="mt-1 space-y-0.5 text-[10px] text-gray-300 animate-in fade-in duration-200">
                    <Link
                      href="/#product"
                      onClick={(e) => scrollToSection(e, "product")}
                      className="block pl-10 py-2.5 rounded-lg hover:bg-gray-700/50 hover:text-white transition-all duration-200"
                    >
                      {t("products.search")}
                    </Link>

                    <Link
                      href="/#yarn"
                      onClick={(e) => scrollToSection(e, "yarn")}
                      className="block pl-10 py-2.5 rounded-lg hover:bg-gray-700/50 hover:text-white transition-all duration-200"
                    >
                      {t("products.yarn")}
                    </Link>

                    <Link
                      href="/#fabric"
                      onClick={(e) => scrollToSection(e, "fabric")}
                      className="block pl-10 py-2.5 rounded-lg hover:bg-gray-700/50 hover:text-white transition-all duration-200"
                    >
                      {t("products.fabric")}
                    </Link>

                    <Link
                      href="/#clothing"
                      onClick={(e) => scrollToSection(e, "clothing")}
                      className="block pl-10 py-2.5 rounded-lg hover:bg-gray-700/50 hover:text-white transition-all duration-200"
                    >
                      {t("products.clothing")}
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
                    className="ml-6 block text-left bg-transparent border-0 text-white cursor-pointer font-semibold text-xs"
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
                    className="ml-6 block text-left bg-transparent border-0 text-white cursor-pointer font-semibold text-xs"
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