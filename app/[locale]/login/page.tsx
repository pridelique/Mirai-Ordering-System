"use client"
import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"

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
    <div className="mt-8 flex min-h-screen items-center justify-center bg-gray-900 px-4">
      <div className="px-6 bg-gray-800 p-4 rounded-lg text-white text-sm transition max-w-[300px] w-full border border-gray-600 hover:border-gray-400">
        
        <div className="text-center">
          <h2 className="mt-2 text-2xl sm:text-3xl text-center font-semibold tracking-tight text-white">{t("title")}</h2>
        </div>

        <form className="mt-2" onSubmit={handleSubmit}>
          
          {error && (
            <div className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400 border border-red-500/20">
              {error}
            </div>
          )}

          <div className="space-y-2 mb-2">
            <div>
              <label className="text-sm text-gray-300 block tracking-tight">{t("emailLabel")}</label>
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

            <div>
              <label className="text-sm text-gray-300 block tracking-tight">{t("passwordLabel")}</label>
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
            <span className="text-gray-400">{t("noAccount")} </span>
            <a 
              href="/register" 
              className="font-medium text-blue-500 hover:text-blue-400 hover:underline transition-colors"
            >
              Register
            </a>
          </div>
        </form>

      </div>
    </div>
  )
}