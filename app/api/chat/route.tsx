import { NextResponse } from "next/server"
import { supabaseAdmin } from "@/app/lib/supabase-server"
import { auth } from "@/auth"

async function getEmail() {
  const session = await auth()
  return session?.user?.email ?? null
}

export async function GET(request: Request) {
  const email = await getEmail()
  if (!email) {
    return NextResponse.json({ message: "Please log in first" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const rawAfter = searchParams.get("after")
  const after = rawAfter === null ? 0 : Number(rawAfter)

  if (!Number.isInteger(after) || after < 0) {
    return NextResponse.json({ message: "Invalid parameter" }, { status: 400 })
  }

  const markRead = searchParams.get("read") === "1"

  if (markRead) {
    await supabaseAdmin
      .from("chat_messages")
      .update({ read_by_user: true })
      .eq("user_email", email)
      .eq("sender", "admin")
      .eq("read_by_user", false)
  }

  const [{ data: messages, error }, { count }] = await Promise.all([
    supabaseAdmin
      .from("chat_messages")
      .select("id, sender, body, created_at")
      .eq("user_email", email)
      .gt("id", after)
      .order("id", { ascending: true })
      .limit(200),
    supabaseAdmin
      .from("chat_messages")
      .select("id", { count: "exact", head: true })
      .eq("user_email", email)
      .eq("sender", "admin")
      .eq("read_by_user", false),
  ])

  if (error) {
    console.error("Chat GET Error:", error)
    return NextResponse.json({ message: "Failed to load messages" }, { status: 500 })
  }

  return NextResponse.json({ messages, unread: count ?? 0 })
}

export async function POST(request: Request) {
  const email = await getEmail()
  if (!email) {
    return NextResponse.json({ message: "Please log in first" }, { status: 401 })
  }

  const { body } = await request.json()
  const text = String(body ?? "").trim()

  if (!text || text.length > 2000) {
    return NextResponse.json({ message: "Message must be 1-2000 characters" }, { status: 400 })
  }

  const { data, error } = await supabaseAdmin
    .from("chat_messages")
    .insert([{ user_email: email, sender: "user", body: text, read_by_user: true }])
    .select("id, sender, body, created_at")
    .single()

  if (error) {
    console.error("Chat POST Error:", error)
    return NextResponse.json({ message: "Failed to send message" }, { status: 500 })
  }

  return NextResponse.json(data)
}
