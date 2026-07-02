"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useTranslations } from "next-intl"

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EditProfileModal({ isOpen, onClose }: EditProfileModalProps) {
  const { data: session, update } = useSession()
  const t = useTranslations("ProfileModal")
  
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [password, setPassword] = useState("")
  
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (session?.user && isOpen) {
      setName(session.user.name || "")
      setEmail(session.user.email || "")
      setPhone((session.user as any).phone || "")
      setAddress((session.user as any).address || "")
    }
  }, [session, isOpen])

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    setSuccess("")

    try {
      const res = await fetch("/api/user/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, address, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || t("errors.default"))
        setIsLoading(false)
        return
      }

      setSuccess(t("successMessage"))
      setPassword("")

      setTimeout(async () => {
        onClose() 
        await update({
          ...session,
          user: {
            ...session?.user,
            name: name,
            phone: phone,
            address: address,
          }
        })
        setSuccess("")
        setIsLoading(false)
      }, 1200)

    } catch (err) {
      setError(t("errors.tryLater"))
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-md px-4 py-6">
      <div className="px-6 bg-gray-800 p-5 rounded-lg text-white text-sm transition max-w-[320px] w-full border border-gray-600 hover:border-gray-400 max-h-[90vh] flex flex-col">
        
        <div className="text-center flex-shrink-0">
          <h2 className="mt-2 text-2xl sm:text-3xl text-center font-semibold tracking-tight text-white">{t("title")}</h2>
          <p className="text-[11px] text-gray-400 mt-1">{t("subtitle")}</p>
        </div>

        <form className="mt-4 flex-1 overflow-y-auto scrollbar-none space-y-4 pr-1" onSubmit={handleSubmit}>
          
          {error && (
            <div className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400 border border-red-500/20">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-lg bg-green-500/10 p-3 text-sm text-green-400 border border-green-500/20">
              {success}
            </div>
          )}

          <div className="space-y-2">
            <div>
              <label className="text-sm text-gray-300 block tracking-tight mb-1">{t("fields.name.label")}</label>
              <input
                type="text"
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="text-sm text-gray-300 block tracking-tight mb-1">{t("fields.email.label")}</label>
              <input
                type="email"
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-400 opacity-50 cursor-not-allowed"
                value={email}
                disabled={true}
              />
            </div>

            <div>
              <label className="text-sm text-gray-300 block tracking-tight mb-1">{t("fields.phone.label")}</label>
              <input
                type="tel"
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="text-sm text-gray-300 block tracking-tight mb-1">{t("fields.address.label")}</label>
              <textarea
                rows={2}
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-400 resize-none text-xs"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div className="pt-1">
              <label className="text-sm text-gray-300 block tracking-tight mb-1">{t("fields.password.label")}</label>
              <input
                type="password"
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="pt-2 sticky bottom-0 bg-gray-800">
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full rounded-lg bg-indigo-500 px-3 py-2.5 text-sm font-semibold text-white shadow hover:bg-indigo-400 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400
                ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {isLoading ? t("loadingBtn") : t("submitBtn")}
            </button>

            <div className="text-center text-[10px] pt-3">
              <button 
                type="button"
                onClick={onClose}
                disabled={isLoading}
                className="text-gray-400 hover:text-white transition-colors focus:outline-none bg-transparent border-0 cursor-pointer"
              >
                ← Cancel & Go Back
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  )
}