"use client"
import { useSession } from "next-auth/react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/app/lib/supabase" 

interface OrderHistoryItem {
  id: number
  user_email: string
  item_name: string
  price: number
  quantity: number
  image?: string
  status: "completed" | "confirmed" | "shipped" | string // รองรับสถานะที่ละเอียดขึ้น
  slip_url: string | null
  shipping_address?: string | null // เพิ่มช่องแสดงที่อยู่จัดส่ง
  [key: string]: any 
}

export default function HistoryPage() {
  const { data: session } = useSession()
  const [orders, setOrders] = useState<OrderHistoryItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const router = useRouter()

  const fetchOrderHistory = async (email: string) => {
    try {
      setIsLoading(true)
      setError("")
      
      // 🔍 ดึงทุกออเดอร์ที่จ่ายเงินแล้ว (completed), ตรวจสลิปแล้ว (confirmed) และ ส่งของแล้ว (shipped)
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
      setError("ไม่สามารถโหลดข้อมูลประวัติการสั่งซื้อได้ กรุณาลองใหม่อีกครั้ง")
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
    if (!possibleDateStr) return "ไม่ระบุวันที่"
    
    const parsedDate = new Date(possibleDateStr)
    if (isNaN(parsedDate.getTime())) {
      return typeof possibleDateStr === "string" ? possibleDateStr.split("T")[0] : "ไม่ระบุวันที่"
    }

    return parsedDate.toLocaleDateString("th-TH", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    })
  }

  // 🎨 ฟังก์ชันช่วยเลือกสีและข้อความของแต่ละ Status
  const renderStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <span className="text-[10px] text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded font-medium block w-max">
            ⏳ รอตรวจสอบสลิป
          </span>
        )
      case "confirmed":
        return (
          <span className="text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded font-medium block w-max">
            ✓ ตรวจสอบสลิปสำเร็จ (เตรียมจัดส่ง)
          </span>
        )
      case "shipped":
        return (
          <span className="text-[10px] text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded font-medium block w-max">
            📦 จัดส่งสินค้าเรียบร้อยแล้ว
          </span>
        )
      default:
        return (
          <span className="text-[10px] text-gray-400 bg-gray-500/10 border border-gray-500/20 px-2 py-0.5 rounded font-medium block w-max">
            {status}
          </span>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gray-800 text-white pt-24 pb-12">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        
        {/* ส่วนหัวเว็บ */}
        <div className="text-left sm:text-center pb-6">
          <h2 className="text-xs sm:text-sm font-semibold text-indigo-400">Mirai Textile</h2>
          <p className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">Order History</p>
          {session?.user?.email && (
            <p className="mt-1 text-xs text-indigo-300">Account: <span className="underline">{session.user.email}</span></p>
          )}
        </div>

        <div className="mt-0 rounded-2xl bg-gray-900 p-6 shadow-lg border border-gray-600">
          
          {error && (
            <div className="mb-4 rounded-lg bg-red-500/10 p-3 text-sm text-red-400 border border-red-500/20">
              ⚠️ {error}
            </div>
          )}

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-sm text-gray-400 animate-pulse">กำลังดึงข้อมูลประวัติการสั่งซื้อของคุณ...</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-sm text-gray-400">คุณยังไม่มีประวัติการชำระเงินหรือสั่งซื้อในระบบขณะนี้</p>
              <button 
                onClick={() => router.push("/")}
                className="mt-4 text-xs font-semibold text-indigo-400 hover:text-indigo-300 underline bg-transparent border-0 cursor-pointer"
              >
                ← ไปเลือกดูสินค้าหน้าแรก
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-gray-700">
              {orders.map((item) => (
                <li key={item.id} className="flex py-6 items-start sm:items-center justify-between gap-4">
                  
                  {/* ฝั่งซ้าย: รูปสินค้า และ ข้อมูลออเดอร์ */}
                  <div className="flex flex-1 min-w-0">
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border border-gray-700 bg-gray-800">
                      {item.image ? (
                        <img src={item.image} alt={item.item_name} className="h-full w-full object-cover" />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-[10px] text-gray-500">No Image</div>
                      )}
                    </div>

                    <div className="ml-4 flex flex-1 flex-col justify-between py-1">
                      <div>
                        <div className="flex items-start justify-between text-xs font-semibold text-white">
                          <h3 className="truncate pr-2">{item.item_name}</h3>
                        </div>
                        <p className="text-[10px] text-gray-400 mt-0.5">Qty {item.quantity}</p>
                        
                        {/* 🏷️ แสดงป้ายสเตตัสแยกสีตามกระบวนการส่ง */}
                        <div className="mt-2">
                          {renderStatusBadge(item.status)}
                        </div>

                        {/* 🏠 แสดงที่อยู่จัดส่งพ่วงท้ายเข้าไปด้านล่างเพื่อให้ลูกค้าอุ่นใจ */}
                        {item.shipping_address && (
                          <p className="text-[10px] text-gray-400 mt-2 bg-gray-800/50 p-1.5 rounded border border-gray-700 max-w-md truncate">
                            📍 ที่อยู่จัดส่ง: <span className="text-gray-300">{item.shipping_address}</span>
                          </p>
                        )}
                      </div>
                      
                      <div className="mt-3">
                        <p className="text-[9px] text-gray-500">รหัสออเดอร์: #{item.id}</p>
                        <p className="text-[9px] text-gray-400">วันที่ซื้อ: {getAndFormatDate(item)}</p> 
                      </div>
                    </div>
                  </div>

                  {/* ฝั่งขวา: ยอดรวม และ รูปสลิปโอนเงิน */}
                  <div className="flex flex-col items-end justify-between self-stretch h-full min-w-[100px]">
                    <p className="text-xs font-bold text-indigo-400">฿{(item.price * item.quantity).toLocaleString()}</p>
                    
                    {item.slip_url ? (
                      <div className="w-14 h-14 sm:w-16 sm:h-16 border border-gray-600 rounded-lg overflow-hidden bg-gray-950 relative group mt-2">
                        <img 
                          src={item.slip_url} 
                          alt="Slip Attachment" 
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform" 
                        />
                        <a 
                          href={item.slip_url} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 flex items-center justify-center text-[8px] font-medium text-white transition-opacity text-center px-1"
                        >
                          คลิกดู<br/>เพิ่มเติม
                        </a>
                      </div>
                    ) : (
                      <div className="w-14 h-14 sm:w-16 sm:h-16 border border-dashed border-gray-700 rounded-lg flex items-center justify-center bg-gray-950 mt-2">
                        <span className="text-[8px] text-gray-600 text-center">ไม่มีสลิป</span>
                      </div>
                    )}
                  </div>

                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ปุ่มกลับหน้า Cart */}
        <div className="mt-6 flex justify-end">
          <button 
            onClick={() => router.push("/cart")}
            className="text-xs font-bold text-gray-400 hover:text-white transition-colors bg-gray-900 border border-gray-600 px-4 py-2 rounded-lg shadow focus:outline-none cursor-pointer"
          >
            ← Back To Cart
          </button>
        </div>

      </div>
    </div>
  )
}