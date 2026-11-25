import { NextResponse } from "next/server"
import { supabaseAdmin } from "@/app/lib/supabase-server"
import { auth } from "@/auth" 
import bcrypt from "bcryptjs"

export async function PUT(request: Request) {
  try {
    const session = await auth()
    
    if (!session || !session.user?.email) {
      return NextResponse.json({ message: "Please log in first" }, { status: 401 })
    }

    const { name, phone, address, password } = await request.json()
    const userEmail = session.user.email

    if (!name || !phone || !address) {
      return NextResponse.json({ message: "Please enter all information" }, { status: 400 })
    }

    const updateData: any = {
      name: name,
      phone: phone,
      address: address
    }

    if (password && password.trim() !== "") {
      if (String(password).length < 6) {
        return NextResponse.json({ message: "Password must be at least 6 characters" }, { status: 400 })
      }
      const salt = await bcrypt.genSalt(10)
      const hashedPassword = await bcrypt.hash(password.toString(), salt)
      updateData.password = hashedPassword
    }

    const { error } = await supabaseAdmin
      .from("users")
      .update(updateData)
      .eq("email", userEmail)

    if (error) {
      throw error
    }

    return NextResponse.json({ message: "Update done" }, { status: 200 })

  } catch (error) {
    console.error("Update User Error via Supabase:", error)
    return NextResponse.json({ message: "Please recheck information" }, { status: 500 })
  }
}