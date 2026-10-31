"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import { fieldClass, labelClass, primaryButtonClass, errorBoxClass, successBoxClass } from "@/components/ui"

export default function RegisterPage() {
  const router = useRouter()
  const t = useTranslations("Register")
  
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("") // เพิ่ม State สำหรับเบอร์โทรศัพท์
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [address, setAddress] = useState("")
  
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    setSuccess("")

    if (password.length < 6) {
      setError(t("validation.passwordLength"))
      setIsLoading(false)
      return
    }

    if (password !== confirmPassword) {
      setError(t("validation.passwordMismatch"))
      setIsLoading(false)
      return
    }

    try {
        const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, password, address }), // ส่ง phone ไป Backend ด้วย
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || t("errors.default"))
        setIsLoading(false)
      } else {
        setSuccess(t("successMessage"))
        setTimeout(() => {
          router.push("/login")
        }, 2000)
      }
    } catch (err: any) {
      setError(`${t("errors.prefix")} ${err.message || t("errors.tryLater")}`)
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-3 pb-12 pt-24 sm:px-4">
      <div className="tile-in grid w-full max-w-4xl rounded-[2rem] bg-surface p-2.5 md:grid-cols-[0.9fr_1.1fr]">
        <div className="hidden items-center justify-center rounded-3xl bg-lavender md:flex">
          <img src="/products/knitted_fabric.svg" alt="" aria-hidden="true" className="w-full max-w-sm object-contain p-8" />
        </div>
      <div className="p-5 sm:p-9">
        <h2 className="font-display text-4xl font-medium tracking-tight text-ink">{t("title")}</h2>

        <form className="mt-7" onSubmit={handleSubmit}>
          {error && (
            <div className={`${errorBoxClass} mb-5`}>
              {error}
            </div>
          )}

          {success && (
            <div className={`${successBoxClass} mb-5`}>
              {success}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="reg-name" className={labelClass}>{t("fields.name.label")}</label>
              <input
                id="reg-name"
                type="text"
                required
                autoComplete="name"
                className={fieldClass}
                placeholder={t("fields.name.placeholder")}
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div>
              <label htmlFor="reg-email" className={labelClass}>{t("fields.email.label")}</label>
              <input
                id="reg-email"
                type="email"
                required
                autoComplete="email"
                className={fieldClass}
                placeholder="Mirai@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div>
              <label htmlFor="reg-phone" className={labelClass}>{t("fields.phone.label")}</label>
              <input
                id="reg-phone"
                type="tel"
                required
                autoComplete="tel"
                className={fieldClass}
                placeholder="xxxxxxxxxx"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div>
              <label htmlFor="reg-address" className={labelClass}>{t("fields.address.label")}</label>
              <textarea
                id="reg-address"
                rows={3}
                required
                className={`${fieldClass} resize-none`}
                placeholder={t("fields.address.placeholder")}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
              <label htmlFor="reg-password" className={labelClass}>{t("fields.password.label")}</label>
              <input
                id="reg-password"
                type="password"
                required
                autoComplete="new-password"
                className={fieldClass}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <div>
              <label htmlFor="reg-confirm" className={labelClass}>{t("fields.confirmPassword.label")}</label>
              <input
                id="reg-confirm"
                type="password"
                required
                autoComplete="new-password"
                className={fieldClass}
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`${primaryButtonClass} mt-7`}
          >
            {isLoading ? t("loadingBtn") : t("submitBtn")}
          </button>

          <div className="mt-6 text-center text-sm">
            <a href="/login" className="text-ink-soft transition-colors hover:text-ink">
              ← Back To Log In
            </a>
          </div>
        </form>
      </div>
      </div>
    </div>
  )
}
