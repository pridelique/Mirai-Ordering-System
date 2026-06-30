import { NextResponse } from "next/server"
import { supabase } from "@/app/lib/supabase"
import { auth } from "@/auth" // เช็คตำแหน่งไฟล์ auth.ts หลักของคุณให้ถูกต้อง
import bcrypt from "bcryptjs"

export async function PUT(request: Request) {
  try {
    const session = await auth()
    
    if (!session || !session.user?.email) {
      return NextResponse.json({ message: "ไม่มีสิทธิ์เข้าถึง กรุณาล็อกอินก่อน" }, { status: 401 })
    }

    const { name, address, password } = await request.json()
    const userEmail = session.user.email

    if (!name) {
      return NextResponse.json({ message: "กรุณากรอกชื่อ-นามสกุล" }, { status: 400 })
    }

    const updateData: any = {
      name: name,
      address: address || ""
    }

    if (password && password.trim() !== "") {
      const salt = await bcrypt.genSalt(10)
      const hashedPassword = await bcrypt.hash(password.toString(), salt)
      updateData.password = hashedPassword
    }

    const { error } = await supabase
      .from("users")
      .update(updateData)
      .eq("email", userEmail)

    if (error) {
      throw error
    }

    return NextResponse.json({ message: "อัปเดตข้อมูลสำเร็จแล้ว" }, { status: 200 })

  } catch (error) {
    console.error("Update User Error via Supabase:", error)
    return NextResponse.json({ message: "เกิดข้อผิดพลาดภายในระบบหลังบ้าน" }, { status: 500 })
  }
}