export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { supabase } from "@/app/lib/supabase"; // เช็คตำแหน่งไฟล์ supabase.ts ของคุณให้ถูกต้อง
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const { name, email, password, address } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ message: "กรุณากรอกข้อมูลให้ครบถ้วน" }, { status: 400 });
    }

    // 🔎 1. เช็คว่าอีเมลซ้ำในตาราง users ของ Supabase หรือไม่
    const { data: existingUser, error: checkError } = await supabase
      .from("users")
      .select("email")
      .eq("email", email)
      .maybeSingle();

    if (existingUser) {
      return NextResponse.json({ message: "อีเมลนี้ถูกใช้งานไปแล้ว กรุณาใช้อีเมลอื่น" }, { status: 400 });
    }

    // 🔐 2. แฮชรหัสผ่านเพื่อความปลอดภัยก่อนเซฟลงเบส
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password.toString(), salt);

    // 💾 3. ยิงข้อมูลเข้าตาราง users บน Supabase
    const { error: insertError } = await supabase
      .from("users")
      .insert([
        {
          name: name,
          email: email,
          password: hashedPassword,
          address: address || "" 
        }
      ]);

    if (insertError) {
      throw insertError;
    }

    console.log(`บันทึกสมาชิกใหม่ลง Supabase สำเร็จ: ${email}`);
    return NextResponse.json({ message: "ลงทะเบียนสมาชิกสำเร็จแล้ว!" }, { status: 201 });

  } catch (error) {
    console.error("Register Error via Supabase:", error);
    return NextResponse.json({ message: "เกิดข้อผิดพลาดภายในระบบหลังบ้าน" }, { status: 500 });
  }
}