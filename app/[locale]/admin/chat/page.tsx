"use client"
import { useSession } from "next-auth/react"
import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { tints } from "@/components/ui"

type Conversation = {
  email: string
  name: string | null
  lastMessage: string
  lastSender: "user" | "admin"
  lastAt: string
  unread: number
}

type Message = {
  id: number
  sender: "user" | "admin"
  body: string
  created_at: string
}

const formatTime = (iso: string) => {
  const d = new Date(iso)
  const sameDay = d.toDateString() === new Date().toDateString()
  return sameDay
    ? d.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" })
    : d.toLocaleDateString("th-TH", { day: "numeric", month: "short" })
}

export default function AdminChatPage() {
  const { data: session, status } = useSession()
  const isAdmin = (session?.user as any)?.role === "admin"

  const [conversations, setConversations] = useState<Conversation[]>([])
  const [active, setActive] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [draft, setDraft] = useState("")
  const [sending, setSending] = useState(false)
  const [error, setError] = useState("")
  const [query, setQuery] = useState("")
  const lastId = useRef(0)
  const listRef = useRef<HTMLDivElement>(null)

  const loadConversations = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/chat")
      if (!res.ok) return
      const data = await res.json()
      setConversations(data.conversations ?? [])
    } catch {}
  }, [])

  const loadMessages = useCallback(async (email: string) => {
    try {
      const res = await fetch(`/api/admin/chat?email=${encodeURIComponent(email)}&after=${lastId.current}`)
      if (!res.ok) return
      const data = await res.json()
      if (data.messages?.length) {
        lastId.current = data.messages[data.messages.length - 1].id
        setMessages((prev) => {
          const seen = new Set(prev.map((m) => m.id))
          return [...prev, ...data.messages.filter((m: Message) => !seen.has(m.id))]
        })
        setConversations((list) => list.map((c) => (c.email === email ? { ...c, unread: 0 } : c)))
      }
    } catch {}
  }, [])

  useEffect(() => {
    if (!isAdmin) return
    loadConversations()
    const timer = setInterval(loadConversations, 5000)
    return () => clearInterval(timer)
  }, [isAdmin, loadConversations])

  useEffect(() => {
    if (!isAdmin || !active) return
    lastId.current = 0
    setMessages([])
    loadMessages(active)
    const timer = setInterval(() => loadMessages(active), 3000)
    return () => clearInterval(timer)
  }, [isAdmin, active, loadMessages])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages])

  const send = async () => {
    const text = draft.trim()
    if (!text || !active || sending) return
    setSending(true)
    setError("")
    try {
      const res = await fetch("/api/admin/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: active, body: text }),
      })
      if (!res.ok) throw new Error()
      const saved: Message = await res.json()
      lastId.current = Math.max(lastId.current, saved.id)
      setMessages((prev) => [...prev, saved])
      setConversations((list) =>
        list
          .map((c) => (c.email === active ? { ...c, lastMessage: saved.body, lastSender: "admin" as const, lastAt: saved.created_at } : c))
          .sort((a, b) => b.lastAt.localeCompare(a.lastAt))
      )
      setDraft("")
    } catch {
      setError("Message not sent. Try again.")
    } finally {
      setSending(false)
    }
  }

  if (status === "loading") return null

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 pt-24">
        <div className="rounded-[2rem] bg-surface px-8 py-12 text-center">
          <h1 className="font-display text-3xl font-medium text-ink">403</h1>
          <p className="mt-2 text-sm text-ink-soft">This page is for admins only.</p>
        </div>
      </div>
    )
  }

  const q = query.trim().toLowerCase()
  const visible = conversations.filter(
    (c) => !q || c.email.toLowerCase().includes(q) || (c.name ?? "").toLowerCase().includes(q)
  )
  const totalUnread = conversations.reduce((sum, c) => sum + c.unread, 0)
  const activeConversation = conversations.find((c) => c.email === active)
  const tintFor = (email: string) => tints[[...email].reduce((n, ch) => n + ch.charCodeAt(0), 0) % tints.length]
  const initial = (c: Conversation) => (c.name || c.email).trim().charAt(0).toUpperCase()

  return (
    <div className="min-h-screen px-3 pb-16 pt-20 sm:px-4 sm:pt-24">
      <div className="mx-auto max-w-6xl">
        <header className="tile-in flex flex-col gap-5 rounded-[2rem] bg-lavender p-7 sm:flex-row sm:items-end sm:justify-between sm:p-10">
          <div>
            <p className="inline-flex rounded-full bg-surface/70 px-3 py-1 text-[13px] font-medium text-ink-soft">Admin</p>
            <h1 className="mt-5 font-display text-4xl font-medium tracking-tight text-ink sm:text-6xl">Chat</h1>
          </div>
          <nav className="flex gap-2">
            <Link href="/admin" className="rounded-full bg-surface/70 px-4 py-2 text-[13px] font-medium text-ink-soft transition-colors hover:text-ink">
              Orders
            </Link>
            <span className="rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-white">
              Chat
              {totalUnread > 0 && <span className="ml-2 rounded-full bg-blush px-1.5 text-xs text-blush-ink">{totalUnread}</span>}
            </span>
          </nav>
        </header>

        <section className="mt-3 grid h-[70vh] min-h-[32rem] gap-3 md:grid-cols-[20rem_1fr]">
          <div className={`flex-col overflow-hidden rounded-[2rem] bg-surface p-2 ${active ? "hidden md:flex" : "flex"}`}>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or email"
              style={{ outline: "none" }}
              className="m-1 rounded-full bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:ring-2 focus:ring-lavender-deep"
            />
            <div className="mt-1 flex-1 space-y-1 overflow-y-auto">
              {visible.length === 0 ? (
                <p className="px-4 py-12 text-center text-sm text-ink-faint">No conversations yet.</p>
              ) : (
                visible.map((c) => (
                  <button
                    key={c.email}
                    onClick={() => setActive(c.email)}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors ${active === c.email ? "bg-paper" : "hover:bg-paper/60"}`}
                  >
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-ink ${tintFor(c.email)}`}>
                      {initial(c)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className={`truncate text-sm ${c.unread ? "font-semibold text-ink" : "font-medium text-ink"}`}>{c.name || c.email}</span>
                        <span className="shrink-0 text-[11px] tabular-nums text-ink-faint">{formatTime(c.lastAt)}</span>
                      </span>
                      <span className="mt-0.5 flex items-center justify-between gap-2">
                        <span className={`truncate text-xs ${c.unread ? "text-ink" : "text-ink-faint"}`}>
                          {c.lastSender === "admin" ? "You: " : ""}{c.lastMessage}
                        </span>
                        {c.unread > 0 && (
                          <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-ink px-1.5 text-[11px] font-semibold tabular-nums text-white">
                            {c.unread}
                          </span>
                        )}
                      </span>
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>

          <div className={`flex-col overflow-hidden rounded-[2rem] bg-surface p-2 ${active ? "flex" : "hidden md:flex"}`}>
            {!active ? (
              <div className="flex flex-1 items-center justify-center px-8 text-center text-sm text-ink-faint">
                Select a conversation to reply.
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 rounded-3xl bg-paper px-4 py-3">
                  <button
                    onClick={() => setActive(null)}
                    aria-label="Back"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-surface text-ink-soft md:hidden"
                  >
                    ←
                  </button>
                  {activeConversation && (
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-ink ${tintFor(activeConversation.email)}`}>
                      {initial(activeConversation)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{activeConversation?.name || active}</p>
                    <p className="truncate text-xs text-ink-soft">{active}</p>
                  </div>
                </div>

                <div ref={listRef} className="flex-1 space-y-2 overflow-y-auto px-3 py-4">
                  {messages.map((m) => {
                    const mine = m.sender === "admin"
                    return (
                      <div key={m.id} className={`flex flex-col ${mine ? "items-end" : "items-start"}`}>
                        <div
                          className={`max-w-[75%] whitespace-pre-wrap break-words px-4 py-2.5 text-sm leading-relaxed ${
                            mine ? "rounded-[1.25rem] rounded-br-md bg-ink text-white" : "rounded-[1.25rem] rounded-bl-md bg-sage text-ink"
                          }`}
                        >
                          {m.body}
                        </div>
                        <span className="mx-3 mt-1 text-[10px] tabular-nums text-ink-faint">{formatTime(m.created_at)}</span>
                      </div>
                    )
                  })}
                </div>

                {error && <p className="mx-3 mb-2 rounded-xl bg-rose-soft px-3 py-2 text-xs text-rose-ink">{error}</p>}

                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    send()
                  }}
                  className="flex items-end gap-2 rounded-3xl bg-paper p-1.5 ring-2 ring-transparent transition-shadow focus-within:ring-lavender-deep"
                >
                  <textarea
                    rows={1}
                    value={draft}
                    maxLength={2000}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                        e.preventDefault()
                        send()
                      }
                    }}
                    placeholder="Type a reply..."
                    style={{ outline: "none" }}
                    className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint"
                  />
                  <button
                    type="submit"
                    disabled={!draft.trim() || sending}
                    aria-label="Send"
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink text-white transition-[background-color,transform] hover:bg-loom active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </form>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
