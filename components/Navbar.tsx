"use client"

import Image from "next/image"
import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import EditProfileModal from "@/components/EditProfileModal"
import LanguageSwitcher from "@/components/LanguageSwitcher"
import { useTranslations } from "next-intl"

const sectionLinks = [
  { id: "product", key: "products.search", tint: "bg-paper hover:bg-rule" },
  { id: "yarn", key: "products.yarn", tint: "bg-butter hover:bg-butter-deep" },
  { id: "fabric", key: "products.fabric", tint: "bg-lavender hover:bg-lavender-deep" },
  { id: "clothing", key: "products.clothing", tint: "bg-sky hover:bg-sky-deep" },
] as const

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileProductOpen, setMobileProductOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const { data: session, status } = useSession()
  const t = useTranslations("Navbar")
  const isAdmin = (session?.user as any)?.role === "admin"
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const element = document.getElementById(targetId)

    if (element) {
      e.preventDefault()

      const offset = 72
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.scrollY - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      })

      setOpen(false)
      setMenuOpen(false)
    }
  }

  if (status === "loading") {
    return (
      <div className="fixed inset-x-3 top-3 z-50 mx-auto flex h-14 max-w-6xl items-center rounded-full bg-surface/80 px-6 text-sm text-ink-faint backdrop-blur-md sm:inset-x-4">
        {t("loading")}
      </div>
    )
  }

  const navLink = "text-ink-soft transition-colors hover:text-ink"
  const sideLink = "block rounded-2xl px-4 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-paper"

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 rounded-full border border-ink/5 bg-surface/80 pl-5 pr-2 text-[13px] font-medium shadow-[0_10px_30px_-20px_rgba(31,42,39,0.45)] backdrop-blur-md">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <Link href="/#about" className="shrink-0" onClick={(e) => scrollToSection(e, "about")}>
              <Image
                src="/logo.png"
                alt="logo"
                width={28}
                height={26}
                className="opacity-90"
              />
            </Link>

            {session && (
              <span className="truncate text-ink-faint">
                {t("hello")}, <span className="text-ink">{session.user?.name}</span>
              </span>
            )}
          </div>

          <div className="hidden items-center gap-7 sm:flex">
            <Link href="/#about" className={navLink} onClick={(e) => scrollToSection(e, "about")}>
              {t("menu.about")}
            </Link>

            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                className={`flex cursor-pointer items-center gap-1 transition-colors ${open ? "text-ink" : "text-ink-soft hover:text-ink"}`}
              >
                {t("menu.product")}
                <svg
                  className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {open && (
                <div className="absolute left-1/2 top-full z-50 mt-5 grid w-60 -translate-x-1/2 gap-1 rounded-3xl border border-ink/5 bg-surface p-2 shadow-[0_16px_40px_-20px_rgba(31,42,39,0.45)]">
                  {sectionLinks.map((item) => (
                    <Link
                      key={item.id}
                      href={`/#${item.id}`}
                      className={`rounded-2xl px-4 py-2.5 text-[13px] text-ink transition-colors ${item.tint}`}
                      onClick={(e) => scrollToSection(e, item.id)}
                    >
                      {t(item.key)}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/cart" className={navLink}>
              {t("menu.cart")}
            </Link>

            <Link href="/history" className={navLink}>
              {t("menu.history")}
            </Link>
            
            {isAdmin && (
              <Link href="/admin" className="rounded-full bg-lavender px-3 py-1.5 text-ink transition-colors hover:bg-lavender-deep">
                Admin
              </Link>
            )}

            <LanguageSwitcher />
          </div>

          <div className="flex flex-1 items-center justify-end gap-4">
            {session ? (
              <div className="hidden items-center gap-5 sm:flex">
                <button
                  onClick={() => setIsEditOpen(true)}
                  className={`cursor-pointer ${navLink}`}
                >
                  {t("auth.editProfile")}
                </button>
                <button
                  onClick={() => signOut()}
                  className="cursor-pointer rounded-full bg-paper px-4 py-2 text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  {t("auth.logOut")}
                </button>
              </div>
            ) : (
              <Link href="/login" className="hidden rounded-full bg-ink px-4 py-2 text-white transition-colors hover:bg-loom sm:block">
                {t("auth.logIn")}
              </Link>
            )}

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Menu"
              className="flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full bg-paper sm:hidden"
            >
              <span className="block h-[1.5px] w-5 bg-ink"></span>
              <span className="block h-[1.5px] w-5 bg-ink"></span>
              <span className="block h-[1.5px] w-5 bg-ink"></span>
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-ink/30 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
          />

          <div className="relative m-3 ml-auto flex w-72 flex-col rounded-[2rem] bg-surface px-3 pb-5 pt-4 text-ink shadow-[0_20px_50px_-20px_rgba(31,42,39,0.5)]">
            <div className="flex items-center justify-between pl-3">
              <LanguageSwitcher />
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-paper text-ink-soft hover:text-ink"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 space-y-0.5 border-y border-rule py-3">
              <Link
                href="/#about"
                className={sideLink}
                onClick={(e) => scrollToSection(e, "about")}
              >
                {t("menu.about")}
              </Link>

              <div>
                <button
                  onClick={() => setMobileProductOpen(!mobileProductOpen)}
                  aria-expanded={mobileProductOpen}
                  className={`${sideLink} flex w-full cursor-pointer items-center justify-between text-left`}
                >
                  {t("menu.product_mobile")}
                  <svg className={`h-3.5 w-3.5 text-ink-faint transition-transform duration-200 ${mobileProductOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {mobileProductOpen && (
                  <div className="mx-1 mb-2 mt-1 grid gap-1">
                    {sectionLinks.map((item) => (
                      <Link
                        key={item.id}
                        href={`/#${item.id}`}
                        onClick={(e) => scrollToSection(e, item.id)}
                        className={`block rounded-2xl px-4 py-2.5 text-sm text-ink ${item.tint}`}
                      >
                        {t(item.key)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/cart"
                className={sideLink}
                onClick={() => setMenuOpen(false)}
              >
                {t("menu.cart")}
              </Link>

              <Link
                href="/history"
                className={sideLink}
                onClick={() => setMenuOpen(false)}
              >
                {t("menu.history")}
              </Link>
              
              {isAdmin && (
                <Link
                  href="/admin"
                  className="block rounded-2xl bg-lavender px-4 py-3 text-[15px] font-medium text-ink"
                  onClick={() => setMenuOpen(false)}
                >
                  Admin
                </Link>
              )}
            </div>

            <div className="mt-4 space-y-0.5">
              {session && (
                <button
                  onClick={() => {
                    setMenuOpen(false)
                    setIsEditOpen(true)
                  }}
                  className={`${sideLink} w-full cursor-pointer text-left`}
                >
                  {t("auth.editProfile")}
                </button>
              )}

              {session ? (
                <button
                  onClick={() => signOut()}
                  className={`${sideLink} w-full cursor-pointer text-left text-ink-soft`}
                >
                  {t("auth.logOut")}
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 block rounded-full bg-ink px-4 py-3 text-center text-[15px] font-medium text-white transition-colors hover:bg-loom"
                >
                  {t("auth.logIn")}
                </Link>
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
