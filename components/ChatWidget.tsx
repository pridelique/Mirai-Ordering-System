"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession } from "next-auth/react"
import { useTranslations } from "next-intl"

type Message = {
  id: number
  sender: "user" | "admin"
  body: string
  created_at: string
}

export default function ChatWidget() {
  const { data: session, status } = useSession()
  const pathname = usePathname()
  const t = useTranslations("Chat")
  const tNav = useTranslations("Navbar")

  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [unread, setUnread] = useState(0)
  const [draft, setDraft] = useState("")
  const [sending, setSending] = useState(false)
  const [error, setError] = useState("")
  const lastId = useRef(0)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const loggedIn = status === "authenticated"
  const isAdmin = (session?.user as any)?.role === "admin"
  const hidden = status === "loading" || isAdmin || pathname.includes("/admin")

  const poll = useCallback(async (markRead: boolean) => {
    try {
      const res = await fetch(`/api/chat?after=${lastId.current}${markRead ? "&read=1" : ""}`)
      if (!res.ok) return
      const data = await res.json()
      if (data.messages?.length) {
        lastId.current = data.messages[data.messages.length - 1].id
        setMessages((prev) => {
          const seen = new Set(prev.map((m) => m.id))
          return [...prev, ...data.messages.filter((m: Message) => !seen.has(m.id))]
        })
      }
      setUnread(markRead ? 0 : data.unread ?? 0)
    } catch {}
  }, [])

  useEffect(() => {
    if (!loggedIn || hidden) return
    poll(open)
    const timer = setInterval(() => poll(open), open ? 3000 : 15000)
    return () => clearInterval(timer)
  }, [loggedIn, hidden, open, poll])

  useEffect(() => {
    if (!loggedIn) {
      setMessages([])
      setUnread(0)
      lastId.current = 0
    }
  }, [loggedIn])

  useEffect(() => {
    if (open) listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, open])

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const send = async () => {
    const text = draft.trim()
    if (!text || sending) return
    setSending(true)
    setError("")
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: text }),
      })
      if (!res.ok) throw new Error()
      const saved: Message = await res.json()
      lastId.current = Math.max(lastId.current, saved.id)
      setMessages((prev) => [...prev, saved])
      setDraft("")
    } catch {
      setError(t("error"))
    } finally {
      setSending(false)
    }
  }

  if (hidden) return null

  const time = (iso: string) =>
    new Date(iso).toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" })

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <div
          role="dialog"
          aria-label={t("title")}
          className="tile-in flex h-[34rem] max-h-[calc(100dvh-7rem)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-[2rem] bg-surface p-2 shadow-[0_24px_60px_-20px_rgba(31,42,39,0.45)] ring-1 ring-ink/5 sm:w-96"
        >
          <div className="relative overflow-hidden rounded-3xl bg-lavender px-5 pb-5 pt-5">
            <span className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-blush" aria-hidden="true" />
            <span className="absolute -right-2 top-10 h-12 w-12 rounded-full bg-butter" aria-hidden="true" />
            <div className="relative flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-medium leading-tight text-ink">{t("title")}</h2>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">{t("subtitle")}</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label={t("close")}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface/80 text-ink-soft transition-colors hover:bg-ink hover:text-white"
              >
                ✕
              </button>
            </div>
          </div>

          {loggedIn ? (
            <>
              <div ref={listRef} className="flex-1 space-y-2 overflow-y-auto px-2 py-4">
                {messages.length === 0 ? (
                  <p className="px-6 pt-10 text-center text-sm leading-relaxed text-ink-faint">{t("empty")}</p>
                ) : (
                  messages.map((m) => {
                    const mine = m.sender === "user"
                    return (
                      <div key={m.id} className={`flex flex-col ${mine ? "items-end" : "items-start"}`}>
                        {!mine && <span className="mb-1 ml-3 text-[11px] font-medium text-ink-faint">{t("admin")}</span>}
                        <div
                          className={`max-w-[82%] whitespace-pre-wrap break-words px-4 py-2.5 text-sm leading-relaxed ${
                            mine ? "rounded-[1.25rem] rounded-br-md bg-ink text-white" : "rounded-[1.25rem] rounded-bl-md bg-sage text-ink"
                          }`}
                        >
                          {m.body}
                        </div>
                        <span className="mx-3 mt-1 text-[10px] tabular-nums text-ink-faint">{time(m.created_at)}</span>
                      </div>
                    )
                  })
                )}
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
                  ref={inputRef}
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
                  placeholder={t("placeholder")}
                  style={{ outline: "none" }}
                  className="max-h-28 min-h-11 flex-1 resize-none bg-transparent px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint"
                />
                <button
                  type="submit"
                  disabled={!draft.trim() || sending}
                  aria-label={t("send")}
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink text-white transition-[background-color,transform] hover:bg-loom active:scale-95 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
              <p className="text-sm leading-relaxed text-ink-soft">{t("loginRequired")}</p>
              <Link href="/login" onClick={() => setOpen(false)} className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-loom">
                {tNav("auth.logIn")}
              </Link>
            </div>
          )}
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? t("close") : t("button")}
        className="group relative flex h-14 cursor-pointer items-center gap-2.5 rounded-full bg-ink pl-4 pr-5 text-white shadow-[0_14px_30px_-12px_rgba(31,42,39,0.6)] ring-4 ring-lavender transition-transform duration-300 hover:-translate-y-0.5 active:scale-95"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lavender text-ink transition-transform duration-300 group-hover:rotate-[-10deg]">
          {open ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="h-4 w-4" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.8A8 8 0 1 1 21 12Z" />
            </svg>
          )}
        </span>
        <span className="text-sm font-medium">{t("button")}</span>
        {unread > 0 && !open && (
          <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-blush px-1.5 text-xs font-semibold tabular-nums text-blush-ink ring-2 ring-paper">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>
    </div>
  )
}
