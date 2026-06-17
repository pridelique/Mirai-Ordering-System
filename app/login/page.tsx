"use client"
import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()
  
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
      })

      if (result?.error) {
        setError("อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง")
        setIsLoading(false) 
      } else {
        router.push("/product") 
      }
    } catch (err) {
      setError("เกิดข้อผิดพลาดทางเทคนิค กรุณาลองใหม่ภายหลัง")
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 px-4">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-gray-800 p-8 shadow-xl border border-gray-700">
        
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white">เข้าสู่ระบบ</h2>
          <p className="mt-2 text-sm text-gray-400">กรุณากรอกข้อมูลเพื่อเข้าใช้งานระบบ Mirai</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          
          {error && (
            <div className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400 border border-red-500/20">
              ⚠️ {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-300 block mb-2">อีเมล</label>
              <input
                type="email"
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="admin@test.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading} 
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-300 block mb-2">รหัสผ่าน</label>
              <input
                type="password"
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
            className={`w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow hover:bg-blue-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500
              ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {isLoading ? "กำลังตรวจสอบข้อมูล..." : "เข้าสู่ระบบ"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
        <span className="text-gray-400">ยังไม่มีบัญชีใช้งาน? </span>
        <a 
            href="/register" 
            className="font-medium text-blue-500 hover:text-blue-400 hover:underline transition-colors"
        >
            สมัครสมาชิกที่นี่
        </a>
        </div>

      </div>
    </div>
  )
}