"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useTranslations } from "next-intl"
import { fieldClass, labelClass, primaryButtonClass, errorBoxClass, successBoxClass, overlayClass } from "@/components/ui"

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
    <div className={overlayClass}>
      <div role="dialog" aria-modal="true" className="flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-[2rem] bg-surface p-2.5 text-ink shadow-[0_24px_60px_-24px_rgba(31,42,39,0.5)]">
        <div className="shrink-0 rounded-3xl bg-lavender px-6 pb-6 pt-7">
          <h2 className="font-display text-3xl font-medium tracking-tight">{t("title")}</h2>
          <p className="mt-1 text-sm text-ink-soft">{t("subtitle")}</p>
        </div>

        <form className="flex min-h-0 flex-1 flex-col" onSubmit={handleSubmit}>
          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-6">
            {error && (
              <div className={errorBoxClass}>
                {error}
              </div>
            )}

            {success && (
              <div className={successBoxClass}>
                {success}
              </div>
            )}

            <div>
              <label htmlFor="profile-name" className={labelClass}>{t("fields.name.label")}</label>
              <input
                id="profile-name"
                type="text"
                required
                className={fieldClass}
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div>
              <label htmlFor="profile-email" className={labelClass}>{t("fields.email.label")}</label>
              <input
                id="profile-email"
                type="email"
                required
                className={fieldClass}
                value={email}
                disabled={true}
              />
            </div>

            <div>
              <label htmlFor="profile-phone" className={labelClass}>{t("fields.phone.label")}</label>
              <input
                id="profile-phone"
                type="tel"
                required
                className={fieldClass}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div>
              <label htmlFor="profile-address" className={labelClass}>{t("fields.address.label")}</label>
              <textarea
                id="profile-address"
                rows={3}
                required
                className={`${fieldClass} resize-none`}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div>
              <label htmlFor="profile-password" className={labelClass}>{t("fields.password.label")}</label>
              <input
                id="profile-password"
                type="password"
                className={fieldClass}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="shrink-0 border-t border-rule bg-surface px-4 pb-3 pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className={primaryButtonClass}
            >
              {isLoading ? t("loadingBtn") : t("submitBtn")}
            </button>

            <div className="pt-3 text-center">
              <button 
                type="button"
                onClick={onClose}
                disabled={isLoading}
                className="cursor-pointer text-[13px] text-ink-faint transition-colors hover:text-ink"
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
