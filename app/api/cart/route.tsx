import { NextResponse } from "next/server"
import { supabaseAdmin } from "@/app/lib/supabase-server"
import { auth } from "@/auth"
import { getPriceMap } from "@/app/lib/prices"

async function getEmail() {
  const session = await auth()
  return session?.user?.email ?? null
}

export async function GET() {
  const email = await getEmail()
  if (!email) {
    return NextResponse.json({ message: "Please log in first" }, { status: 401 })
  }

  const { data, error } = await supabaseAdmin
    .from("cart")
    .select("*")
    .eq("user_email", email)
    .eq("status", "pending")

  if (error) {
    console.error("Cart GET Error:", error)
    return NextResponse.json({ message: "Failed to load cart" }, { status: 500 })
  }

  return NextResponse.json(data)
}

export async function POST(request: Request) {
  const email = await getEmail()
  if (!email) {
    return NextResponse.json({ message: "Please log in first" }, { status: 401 })
  }

  const { name, image, qty } = await request.json()
  const quantity = Number(qty)

  if (!name || !Number.isInteger(quantity) || quantity <= 0) {
    return NextResponse.json({ message: "Invalid item" }, { status: 400 })
  }

  const priceMap = await getPriceMap()
  const price = priceMap[name]

  if (typeof price !== "number") {
    return NextResponse.json({ message: "Unknown item" }, { status: 400 })
  }

  const { data: rows, error: findError } = await supabaseAdmin
    .from("cart")
    .select("id, quantity")
    .eq("user_email", email)
    .eq("item_name", name)
    .eq("status", "pending")
    .limit(1)

  const existing = rows?.[0]

  if (findError) {
    console.error("Cart POST Error:", findError)
    return NextResponse.json({ message: "Failed to add item" }, { status: 500 })
  }

  const { error } = existing
    ? await supabaseAdmin
        .from("cart")
        .update({ quantity: existing.quantity + quantity })
        .eq("id", existing.id)
    : await supabaseAdmin.from("cart").insert([
        {
          user_email: email,
          item_name: name,
          price,
          quantity,
          image,
          status: "pending",
        },
      ])

  if (error) {
    console.error("Cart POST Error:", error)
    return NextResponse.json({ message: "Failed to add item" }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}

export async function DELETE(request: Request) {
  const email = await getEmail()
  if (!email) {
    return NextResponse.json({ message: "Please log in first" }, { status: 401 })
  }

  const { id } = await request.json()

  const { error } = await supabaseAdmin
    .from("cart")
    .update({ status: "canceled" })
    .eq("id", id)
    .eq("user_email", email)
    .eq("status", "pending")

  if (error) {
    console.error("Cart DELETE Error:", error)
    return NextResponse.json({ message: "Failed to remove item" }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}