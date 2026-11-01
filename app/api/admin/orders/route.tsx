import { NextResponse } from "next/server"
import { supabaseAdmin } from "@/app/lib/supabase-server"
import { auth } from "@/auth"

const STATUSES = ["completed", "confirmed", "shipped"]

async function isAdmin() {
  const session = await auth()
  return (session?.user as any)?.role === "admin"
}

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 })
  }

  const { data, error } = await supabaseAdmin
    .from("cart")
    .select("*")
    .in("status", STATUSES)
    .order("id", { ascending: false })

  if (error) {
    console.error("Admin Orders Error:", error)
    return NextResponse.json({ message: "Failed to load orders" }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function PATCH(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 })
  }

  const { id, status } = await request.json()

  if (!id || !STATUSES.includes(status)) {
    return NextResponse.json({ message: "Invalid order or status" }, { status: 400 })
  }

  const { data, error } = await supabaseAdmin
    .from("cart")
    .update({ status })
    .eq("id", id)
    .select()
    .single()

  if (error) {
    console.error("Admin Update Error:", error)
    return NextResponse.json({ message: "Failed to update status" }, { status: 500 })
  }

  return NextResponse.json(data)
}