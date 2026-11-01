import { NextResponse } from "next/server"
import { supabaseAdmin } from "@/app/lib/supabase-server"
import { auth } from "@/auth"

export async function GET() {
  const session = await auth()
  const email = session?.user?.email

  if (!email) {
    return NextResponse.json({ message: "Please log in first" }, { status: 401 })
  }

  const { data, error } = await supabaseAdmin
    .from("cart")
    .select("*")
    .eq("user_email", email)
    .in("status", ["completed", "confirmed", "shipped"])
    .order("id", { ascending: false })

  if (error) {
    console.error("Order History Error:", error)
    return NextResponse.json({ message: "Failed to load orders" }, { status: 500 })
  }

  return NextResponse.json(data)
}