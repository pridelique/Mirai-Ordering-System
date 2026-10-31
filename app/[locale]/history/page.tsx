"use client"
import { useSession } from "next-auth/react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/app/lib/supabase" 
import { useTranslations } from "next-intl"
import { errorBoxClass, ghostButtonClass, tints } from "@/components/ui"

interface OrderHistoryItem {
  id: number
  user_email: string
  item_name: string
  price: number
  quantity: number
  image?: string
  status: "completed" | "confirmed" | "shipped" | string 
  slip_url: string | null
  shipping_address?: string | null 
  [key: string]: any 
}

export default function HistoryPage() {
  const { data: session } = useSession()
  const [orders, setOrders] = useState<OrderHistoryItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const router = useRouter()
  const t = useTranslations("History")

  const fetchOrderHistory = async (email: string) => {
    try {
      setIsLoading(true)
      setError("")
      
      const { data, error: supabaseError } = await supabase
        .from("cart")
        .select("*")
        .eq("user_email", email)
        .in("status", ["completed", "confirmed", "shipped"]) 
        .order("id", { ascending: false })

      if (supabaseError) throw supabaseError
      
      if (data) {
        console.log("Supabase Raw Data:", data)
        setOrders(data)
      }

    } catch (err: any) {
      console.error("Fetch History Error:", err)
      setError(t("errors.loadFailed"))
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (session?.user?.email) {
      fetchOrderHistory(session.user.email)
    } else if (!session && !isLoading) {
      setIsLoading(false)
    }
  }, [session])

  const getAndFormatDate = (item: OrderHistoryItem) => {
    const possibleDateStr = item.created_at || item.createdAt || item.updated_at || item.date
    if (!possibleDateStr) return t("noDate")
    
    const parsedDate = new Date(possibleDateStr)
    if (isNaN(parsedDate.getTime())) {
      return typeof possibleDateStr === "string" ? possibleDateStr.split("T")[0] : t("noDate")
    }

    return parsedDate.toLocaleDateString("th-TH", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    })
  }

  const renderStatusBadge = (status: string) => {
    const badge = "inline-flex w-max items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium"
    const dot = "h-1.5 w-1.5 rounded-full"
    switch (status) {
      case "completed":
        return (
          <span className={`${badge} bg-butter text-blush-ink`}>
            <span className={`${dot} bg-blush-ink/60`} />
            {t("status.completed")}
          </span>
        )
      case "confirmed":
        return (
          <span className={`${badge} bg-sage text-sage-ink`}>
            <span className={`${dot} bg-loom`} />
            {t("status.confirmed")}
          </span>
        )
      case "shipped":
        return (
          <span className={`${badge} bg-sky text-sky-ink`}>
            <span className={`${dot} bg-sky-ink/70`} />
            {t("status.shipped")}
          </span>
        )
      default:
        return (
          <span className={`${badge} bg-rule text-ink-soft`}>
            {status}
          </span>
        )
    }
  }

  return (
    <div className="min-h-screen px-3 pb-16 pt-20 sm:px-4 sm:pt-24">
      <div className="mx-auto max-w-6xl">
        <header className="tile-in rounded-[2rem] bg-sky p-7 sm:p-10">
          <p className="inline-flex rounded-full bg-surface/70 px-3 py-1 text-[13px] font-medium text-sky-ink">Mirai Textile</p>
          <h1 className="mt-5 font-display text-4xl font-medium tracking-tight text-ink sm:text-6xl">{t("title")}</h1>
          {session?.user?.email && (
            <p className="mt-3 text-sm text-ink-soft">{t("account")} <span className="font-medium text-ink">{session.user.email}</span></p>
          )}
        </header>

        <section className="mt-3">
          {error && (
            <div className={`${errorBoxClass} mb-3`}>
              {error}
            </div>
          )}

          {isLoading ? (
            <div className="rounded-[2rem] bg-surface px-6 py-20 text-center">
              <p className="animate-pulse text-sm text-ink-soft">{t("loadingMessage")}</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="rounded-[2rem] bg-surface px-6 py-20 text-center">
              <p className="text-sm text-ink-soft">{t("emptyHistory")}</p>
              <button 
                onClick={() => router.push("/")}
                className={`${ghostButtonClass} mt-5`}
              >
                {t("goToHome")}
              </button>
            </div>
          ) : (
            <ul className="grid gap-3">
              {orders.map((item, index) => (
                <li key={item.id} className="flex items-start gap-4 rounded-[2rem] bg-surface p-3 pr-4 sm:gap-5 sm:p-4 sm:pr-5">
                  <div className={`h-20 w-20 shrink-0 overflow-hidden rounded-3xl sm:h-28 sm:w-28 ${tints[index % tints.length]}`}>
                    {item.image ? (
                      <img src={item.image} alt={item.item_name} className="h-full w-full object-contain p-1" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs text-ink-faint">{t("noImage")}</div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 py-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="truncate text-[15px] font-semibold text-ink">{item.item_name}</h3>
                      <p className="shrink-0 text-[15px] font-semibold tabular-nums text-ink">฿{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                    <p className="mt-0.5 text-sm text-ink-soft">{t("qty")} <span className="tabular-nums text-ink">{item.quantity}</span></p>

                    <div className="mt-3">
                      {renderStatusBadge(item.status)}
                    </div>

                    {item.shipping_address && (
                      <p className="mt-3 max-w-md truncate text-[13px] text-ink-faint">
                        {t("shippingAddress")} <span className="text-ink-soft">{item.shipping_address}</span>
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink-faint">
                      <p>{t("orderId")} <span className="tabular-nums text-ink-soft">#{item.id}</span></p>
                      <p>{t("purchaseDate")} <span className="text-ink-soft">{getAndFormatDate(item)}</span></p>
                    </div>
                  </div>

                  {item.slip_url ? (
                    <a 
                      href={item.slip_url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="group relative h-16 w-14 shrink-0 overflow-hidden rounded-2xl bg-paper sm:h-20 sm:w-16"
                    >
                      <img 
                        src={item.slip_url} 
                        alt="Slip Attachment" 
                        className="h-full w-full object-cover object-top" 
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-ink/70 px-1 text-center text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        {t("viewSlip")}
                      </span>
                    </a>
                  ) : (
                    <div className="flex h-16 w-14 shrink-0 items-center justify-center rounded-2xl border border-dashed border-ink/15 px-1 sm:h-20 sm:w-16">
                      <span className="text-center text-[10px] text-ink-faint">{t("noSlip")}</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="mt-6 flex justify-end">
          <button 
            onClick={() => router.push("/cart")}
            className={ghostButtonClass}
          >
            ← Back To Cart
          </button>
        </div>
      </div>
    </div>
  )
}
