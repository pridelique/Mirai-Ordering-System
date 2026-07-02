"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"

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
    <div className="mt-20 mb-10 flex min-h-screen items-center justify-center bg-gray-900 px-4">
      <div className="px-6 bg-gray-800 p-4 rounded-lg text-white text-sm transition max-w-[300px] w-full border border-gray-600 hover:border-gray-400">
        
        <div className="text-center">
          <h2 className="mt-2 text-2xl sm:text-3xl text-center font-semibold tracking-tight text-white">{t("title")}</h2>
        </div>

        <form className="mt-2" onSubmit={handleSubmit}>
          
          {error && (
            <div className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400 border border-red-500/20 mb-3">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-lg bg-green-500/10 p-3 text-sm text-green-400 border border-green-500/20 mb-3">
              {success}
            </div>
          )}

          <div className="space-y-2 mb-2">
            <div>
              <label className="text-sm text-gray-300 block tracking-tight">{t("fields.name.label")}</label>
              <input
                type="text"
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                placeholder={t("fields.name.placeholder")}
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="text-sm text-gray-300 block tracking-tight">{t("fields.email.label")}</label>
              <input
                type="email"
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                placeholder="Mirai@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>

            {/* ช่องกรอกเบอร์โทรศัพท์ (Required) */}
            <div>
              <label className="text-sm text-gray-300 block tracking-tight">{t("fields.phone.label")}</label>
              <input
                type="tel"
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                placeholder="xxxxxxxxxx"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={isLoading}
              />
            </div>

            {/* ช่องกรอกที่อยู่ (เปลี่ยนเป็น Required แล้ว) */}
            <div>
              <label className="text-sm text-gray-300 block tracking-tight">{t("fields.address.label")}</label>
              <textarea
                rows={2}
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-400 resize-none"
                placeholder={t("fields.address.placeholder")}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="text-sm text-gray-300 block tracking-tight">{t("fields.password.label")}</label>
              <input
                type="password"
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="text-sm text-gray-300 block tracking-tight">{t("fields.confirmPassword.label")}</label>
              <input
                type="password"
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full rounded-lg bg-indigo-500 px-3 py-2.5 text-sm font-semibold text-white shadow hover:bg-indigo-400 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400 mt-6
              ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {isLoading ? t("loadingBtn") : t("submitBtn")}
          </button>

          <div className="text-right text-[10px] pt-2 mb-4">
            <a href="/login" className="text-gray-400 hover:text-white transition-colors">
              ← Back To Log In
            </a>
          </div>
        </form>

      </div>
    </div>
  )
}