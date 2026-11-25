export const dynamic = 'force-dynamic';
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/app/lib/supabase-server";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const { name, email, phone, password, address } = await request.json();

    if (!name || !email || !phone || !password || !address) {
      return NextResponse.json({ message: "Please enter all information" }, { status: 400 });
    }

    if (String(password).length < 6) {
      return NextResponse.json({ message: "Password must be at least 6 characters" }, { status: 400 });
    }

    const { data: existingUser, error: checkError } = await supabaseAdmin
      .from("users")
      .select("email")
      .eq("email", email)
      .maybeSingle();

    if (existingUser) {
      return NextResponse.json({ message: "Email is already used" }, { status: 400 });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password.toString(), salt);

    const { error: insertError } = await supabaseAdmin
      .from("users")
      .insert([
        {
          name: name,
          email: email,
          phone: phone,
          password: hashedPassword,
          address: address
        }
      ]);

    if (insertError) {
      throw insertError;
    }

    console.log(`บันทึกสมาชิกใหม่ลง Supabase สำเร็จ: ${email}`);
    return NextResponse.json({ message: "Registration done" }, { status: 201 });

  } catch (error) {
    console.error("Register Error via Supabase:", error);
    return NextResponse.json({ message: "Please recheck information" }, { status: 500 });
  }
}