import { NextResponse } from "next/server"
import { supabaseAdmin } from "@/app/lib/supabase-server"
import { auth } from "@/auth"

async function isAdmin() {
  const session = await auth()
  return (session?.user as any)?.role === "admin"
}

export async function GET(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 })
  }

  const { searchParams } = new URL(request.url)
  const email = searchParams.get("email")

  if (email) {
    const after = Number(searchParams.get("after") || 0)

    await supabaseAdmin
      .from("chat_messages")
      .update({ read_by_admin: true })
      .eq("user_email", email)
      .eq("sender", "user")
      .eq("read_by_admin", false)

    const { data, error } = await supabaseAdmin
      .from("chat_messages")
      .select("id, sender, body, created_at")
      .eq("user_email", email)
      .gt("id", after)
      .order("id", { ascending: true })
      .limit(200)

    if (error) {
      console.error("Admin Chat GET Error:", error)
      return NextResponse.json({ message: "Failed to load messages" }, { status: 500 })
    }

    return NextResponse.json({ messages: data })
  }

  const { data, error } = await supabaseAdmin
    .from("chat_messages")
    .select("user_email, sender, body, read_by_admin, created_at")
    .order("id", { ascending: false })
    .limit(2000)

  if (error) {
    console.error("Admin Chat List Error:", error)
    return NextResponse.json({ message: "Failed to load conversations" }, { status: 500 })
  }

  const map = new Map<string, { email: string; lastMessage: string; lastSender: string; lastAt: string; unread: number }>()
  for (const m of data ?? []) {
    let c = map.get(m.user_email)
    if (!c) {
      c = { email: m.user_email, lastMessage: m.body, lastSender: m.sender, lastAt: m.created_at, unread: 0 }
      map.set(m.user_email, c)
    }
    if (m.sender === "user" && !m.read_by_admin) c.unread += 1
  }

  const conversations = [...map.values()]
  const emails = conversations.map((c) => c.email)

  const { data: users } = emails.length
    ? await supabaseAdmin.from("users").select("email, name").in("email", emails)
    : { data: [] as { email: string; name: string }[] }

  const names = new Map((users ?? []).map((u) => [u.email, u.name]))

  return NextResponse.json({
    conversations: conversations.map((c) => ({ ...c, name: names.get(c.email) ?? null })),
  })
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 })
  }

  const { email, body } = await request.json()
  const text = String(body ?? "").trim()

  if (!email || !text || text.length > 2000) {
    return NextResponse.json({ message: "Invalid message" }, { status: 400 })
  }

  const { data, error } = await supabaseAdmin
    .from("chat_messages")
    .insert([{ user_email: email, sender: "admin", body: text, read_by_admin: true }])
    .select("id, sender, body, created_at")
    .single()

  if (error) {
    console.error("Admin Chat POST Error:", error)
    return NextResponse.json({ message: "Failed to send message" }, { status: 500 })
  }

  return NextResponse.json(data)
}
