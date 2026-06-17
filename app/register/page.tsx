"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function RegisterPage() {
  const router = useRouter()
  
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    setSuccess("")

    if (password.length < 6) {
      setError("รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร")
      setIsLoading(false)
      return
    }

    if (password !== confirmPassword) {
      setError("รหัสผ่านทั้งสองช่องไม่ตรงกัน กรุณาตรวจสอบอีกครั้ง")
      setIsLoading(false)
      return
    }

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || "เกิดข้อผิดพลาดในการสมัครสมาชิก")
        setIsLoading(false)
      } else {
        setSuccess("สมัครสมาชิกสำเร็จแล้ว! กำลังพาท่านไปหน้าเข้าสู่ระบบ...")
        setTimeout(() => {
          router.push("/login")
        }, 2000)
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
          <h2 className="text-3xl font-bold tracking-tight text-white">ลงทะเบียนสมาชิก</h2>
          <p className="mt-2 text-sm text-gray-400">สร้างบัญชีผู้ใช้ใหม่สำหรับระบบ Mirai</p>
        </div>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          
          {error && (
            <div className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400 border border-red-500/20">
              ⚠️ {error}
            </div>
          )}

          {success && (
            <div className="rounded-lg bg-green-500/10 p-3 text-sm text-green-400 border border-green-500/20">
              ✅ {success}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-300 block mb-1">ชื่อ-นามสกุล</label>
              <input
                type="text"
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="สมชาย สายลม"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-300 block mb-1">อีเมล</label>
              <input
                type="email"
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="somchai@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-300 block mb-1">รหัสผ่าน (6 ตัวขึ้นไป)</label>
              <input
                type="password"
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-300 block mb-1">ยืนยันรหัสผ่านอีกครั้ง</label>
              <input
                type="password"
                required
                className="w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
            className={`w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-blue-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 mt-6
              ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {isLoading ? "กำลังบันทึกข้อมูล..." : "ลงทะเบียนสมาชิก"}
          </button>

          <div className="text-center text-sm pt-2">
            <a href="/login" className="text-gray-400 hover:text-white transition-colors">
              ← กลับไปหน้าเข้าสู่ระบบ
            </a>
          </div>
        </form>

      </div>
    </div>
  )
}