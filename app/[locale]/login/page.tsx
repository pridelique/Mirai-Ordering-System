"use client"
import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import { fieldClass, labelClass, primaryButtonClass, errorBoxClass } from "@/components/ui"

export default function LoginPage() {
  const router = useRouter()
  const t = useTranslations("Login")
  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false) 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault() 
    setIsLoading(true)  
    setError("")      

    try {
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
        redirectTo: "/#about"
      })

      if (result?.error) {
        setError(t("errors.invalidCredentials"))
        setIsLoading(false) 
      } else {
        router.push("/#about") 
        router.refresh()
      }
    } catch (err) {
      setError(t("errors.default"))
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-3 pb-12 pt-24 sm:px-4">
      <div className="tile-in grid w-full max-w-4xl rounded-[2rem] bg-surface p-2.5 md:grid-cols-[0.9fr_1.1fr]">
        <div className="hidden items-center justify-center rounded-3xl bg-sage md:flex">
          <img src="/products/cotton_yarn.svg" alt="" aria-hidden="true" className="w-full max-w-sm object-contain p-8" />
        </div>
      <div className="p-5 sm:p-9">
        <h2 className="font-display text-4xl font-medium tracking-tight text-ink">{t("title")}</h2>

        <form className="mt-7" onSubmit={handleSubmit}>
          {error && (
            <div className={`${errorBoxClass} mb-5`}>
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="login-email" className={labelClass}>{t("emailLabel")}</label>
              <input
                id="login-email"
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
              <label htmlFor="login-password" className={labelClass}>{t("passwordLabel")}</label>
              <input
                id="login-password"
                type="password"
                required
                autoComplete="current-password"
                className={fieldClass}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading} 
              />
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
            <span className="text-ink-soft">{t("noAccount")} </span>
            <a 
              href="/register" 
              className="font-semibold text-ink underline decoration-lavender-deep decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
            >
              Register
            </a>
          </div>
        </form>
      </div>
      </div>
    </div>
  )
}
