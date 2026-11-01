"use client"
import { useSession } from "next-auth/react"
import { useEffect, useMemo, useState } from "react"
import { useTranslations } from "next-intl"
import Link from "next/link"
import { errorBoxClass, tints } from "@/components/ui"

type Order = {
  id: number
  user_email: string
  item_name: string
  price: number
  quantity: number
  image?: string
  status: string
  slip_url: string | null
  name?: string | null
  phone?: string | null
  shipping_address?: string | null
  [key: string]: any
}

const STATUSES = ["completed", "confirmed", "shipped"] as const

const statusStyle: Record<string, string> = {
  completed: "bg-butter text-blush-ink",
  confirmed: "bg-sage text-sage-ink",
  shipped: "bg-sky text-sky-ink",
}

export default function AdminPage() {
  const { data: session, status: sessionStatus } = useSession()
  const t = useTranslations("History")
  const label = (key: string) => t(key).replace(/[:：]\s*$/, "")
  const isAdmin = (session?.user as any)?.role === "admin"

  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [filter, setFilter] = useState<"all" | (typeof STATUSES)[number]>("all")
  const [query, setQuery] = useState("")
  const [savingId, setSavingId] = useState<number | null>(null)

  useEffect(() => {
    if (!isAdmin) return
    const load = async () => {
      try {
        setIsLoading(true)
        const res = await fetch("/api/admin/orders")
        if (!res.ok) throw new Error("Failed to load orders")
        setOrders(await res.json())
      } catch (err: any) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [isAdmin])

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: orders.length }
    for (const s of STATUSES) c[s] = orders.filter((o) => o.status === s).length
    return c
  }, [orders])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return orders.filter((o) => {
      if (filter !== "all" && o.status !== filter) return false
      if (!q) return true
      return [String(o.id), o.user_email, o.name, o.item_name, o.phone]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    })
  }, [orders, filter, query])

  const updateStatus = async (order: Order, next: string) => {
    const previous = order.status
    setSavingId(order.id)
    setError("")
    setOrders((list) => list.map((o) => (o.id === order.id ? { ...o, status: next } : o)))
    try {
      const res = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: order.id, status: next }),
      })
      if (!res.ok) throw new Error(`Could not update order #${order.id}`)
    } catch (err: any) {
      setOrders((list) => list.map((o) => (o.id === order.id ? { ...o, status: previous } : o)))
      setError(err.message)
    } finally {
      setSavingId(null)
    }
  }

  const formatDate = (o: Order) => {
    const raw = o.created_at || o.createdAt || o.updated_at || o.date
    if (!raw) return "-"
    const d = new Date(raw)
    if (isNaN(d.getTime())) return String(raw).split("T")[0]
    return d.toLocaleDateString("th-TH", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
  }

  if (sessionStatus === "loading") return null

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

  const filters = [
    { key: "all", label: "All" },
    ...STATUSES.map((s) => ({ key: s, label: t(`status.${s}`) })),
  ] as const

  return (
    <div className="min-h-screen px-3 pb-16 pt-20 sm:px-4 sm:pt-24">
      <div className="mx-auto max-w-6xl">
        <header className="tile-in flex flex-col gap-5 rounded-[2rem] bg-lavender p-7 sm:flex-row sm:items-end sm:justify-between sm:p-10">
          <div>
            <p className="inline-flex rounded-full bg-surface/70 px-3 py-1 text-[13px] font-medium text-ink-soft">Admin</p>
            <h1 className="mt-5 font-display text-4xl font-medium tracking-tight text-ink sm:text-6xl">Orders</h1>
            <p className="mt-3 text-sm text-ink-soft">{session?.user?.email}</p>
          </div>
          <nav className="flex gap-2">
            <span className="rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-white">Orders</span>
            <Link href="/admin/chat" className="rounded-full bg-surface/70 px-4 py-2 text-[13px] font-medium text-ink-soft transition-colors hover:text-ink">
              Chat
            </Link>
          </nav>
        </header>

        <section className="mt-3 rounded-[2rem] bg-surface p-3 sm:p-4">
          <div className="flex flex-col gap-3 p-2 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key as typeof filter)}
                  aria-pressed={filter === f.key}
                  className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${filter === f.key ? "bg-ink text-white" : "bg-paper text-ink-soft hover:text-ink"}`}
                >
                  {f.label}
                  <span className={`ml-2 tabular-nums ${filter === f.key ? "text-white/60" : "text-ink-faint"}`}>{counts[f.key]}</span>
                </button>
              ))}
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search order ID, email, name, item"
              className="w-full rounded-full bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:bg-surface focus:outline-none focus:ring-4 focus:ring-lavender lg:w-80"
            />
          </div>

          {error && <div className={`${errorBoxClass} mx-2 mt-2`}>{error}</div>}

          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[1000px] border-separate border-spacing-y-1.5 text-left text-sm">
              <thead>
                <tr className="text-xs text-ink-faint">
                  <th className="px-3 py-2 font-medium">{label("orderId")}</th>
                  <th className="px-3 py-2 font-medium">Customer</th>
                  <th className="px-3 py-2 font-medium">Item</th>
                  <th className="px-3 py-2 text-right font-medium">Total</th>
                  <th className="px-3 py-2 font-medium">{label("shippingAddress")}</th>
                  <th className="px-3 py-2 font-medium">Slip</th>
                  <th className="px-3 py-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={7} className="animate-pulse px-3 py-16 text-center text-ink-soft">{t("loadingMessage")}</td>
                  </tr>
                ) : visible.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-3 py-16 text-center text-ink-soft">No orders match this filter.</td>
                  </tr>
                ) : (
                  visible.map((o, i) => (
                    <tr key={o.id} className="bg-paper/70 align-top transition-colors hover:bg-paper">
                      <td className="rounded-l-2xl px-3 py-3">
                        <p className="font-semibold tabular-nums text-ink">#{o.id}</p>
                        <p className="mt-0.5 text-xs text-ink-faint">{formatDate(o)}</p>
                      </td>
                      <td className="px-3 py-3">
                        <p className="font-medium text-ink">{o.name || "-"}</p>
                        <p className="text-xs text-ink-soft">{o.user_email}</p>
                        {o.phone && <p className="text-xs text-ink-soft">{o.phone}</p>}
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-3">
                          <div className={`h-11 w-11 shrink-0 overflow-hidden rounded-xl ${tints[i % tints.length]}`}>
                            {o.image && <img src={o.image} alt="" className="h-full w-full object-contain" />}
                          </div>
                          <div>
                            <p className="font-medium text-ink">{o.item_name}</p>
                            <p className="text-xs text-ink-soft">{t("qty")} {o.quantity}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-right font-semibold tabular-nums text-ink">
                        ฿{(o.price * o.quantity).toLocaleString()}
                      </td>
                      <td className="max-w-[200px] px-3 py-3 text-xs leading-relaxed text-ink-soft">
                        {o.shipping_address || "-"}
                      </td>
                      <td className="px-3 py-3">
                        {o.slip_url ? (
                          <a href={o.slip_url} target="_blank" rel="noreferrer" className="block h-12 w-10 overflow-hidden rounded-lg bg-surface ring-1 ring-rule transition hover:ring-ink">
                            <img src={o.slip_url} alt={t("viewSlip")} className="h-full w-full object-cover object-top" />
                          </a>
                        ) : (
                          <span className="whitespace-nowrap text-xs text-ink-faint">{t("noSlip")}</span>
                        )}
                      </td>
                      <td className="rounded-r-2xl px-3 py-3">
                        <select
                          value={o.status}
                          onChange={(e) => updateStatus(o, e.target.value)}
                          disabled={savingId === o.id}
                          className={`w-[250px] cursor-pointer rounded-full border-0 px-3 py-2 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-ink disabled:opacity-60 ${statusStyle[o.status] ?? "bg-rule text-ink-soft"}`}
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>{t(`status.${s}`)}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}
