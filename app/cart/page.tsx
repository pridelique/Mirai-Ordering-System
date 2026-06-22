"use client"
import { useCart } from "@/app/context/CartContext"
import { useSession } from "next-auth/react"
import { useState, useEffect } from "react"

export default function CartPage() {
  const { data: session } = useSession()
  const { cart, removeFromCart, clearCart, fetchCart } = useCart()
  const [isSending, setIsSending] = useState(false)

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  useEffect(() => {
    if (session?.user?.email) {
      fetchCart()
    }
  }, [session])

  const handleCheckout = async () => {
    if (cart.length === 0) return alert("ไม่มีสินค้าในตะกร้าให้ชำระเงิน")
    setIsSending(true)

    try {
      for (const item of cart) {
        await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "update_status",
            id: item.id,
            status: "completed"
          }),
        })
      }

      alert("🎉 สั่งซื้อสำเร็จและอัปเดตสถานะเป็น completed ใน Google Sheet เรียบร้อยแล้ว!")
      clearCart()
    } catch (err) {
      console.error(err)
      alert("เกิดข้อผิดพลาดในการส่งข้อมูล")
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-800 text-white pt-24 pb-12">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="text-left sm:text-center pb-6">
          <h2 className="text-xs sm:text-sm font-semibold text-indigo-400">Mirai Textile</h2>
          <p className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">Shopping Cart</p>
          {session?.user?.email && (
            <p className="mt-1 text-xs text-indigo-300">Ordering as: <span className="underline">{session.user.email}</span></p>
          )}
        </div>

        <div className="mt-0 rounded-2xl bg-gray-900 p-6 shadow-lg border border-gray-600">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-sm text-gray-400">ไม่มีสินค้าในตะกร้าของคุณในขณะนี้</p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-700">
              {cart.map((item, index) => (
                <li key={index} className="flex py-6">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border border-gray-700">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="ml-4 flex flex-1 flex-col">
                    <div className="flex justify-between text-xs font-semibold text-white">
                      <h3>{item.name}</h3>
                      <p className="text-indigo-400">฿{item.price * item.quantity}</p>
                    </div>
                    <div className="flex flex-1 items-end justify-between">
                      <p className="text-[10px] text-gray-400">Qty {item.quantity}</p>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-[10px] font-bold text-red-400 hover:text-red-300 transition"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6 rounded-2xl bg-gray-900 p-6 shadow-lg border border-gray-600">
          <div className="flex justify-between items-center text-xs font-semibold text-white">
            <p>Subtotal</p>
            <p className="text-indigo-400">฿{subtotal}</p>
          </div>
          <button 
            onClick={handleCheckout}
            disabled={isSending || cart.length === 0}
            className="mt-5 w-full rounded-md bg-indigo-500 py-2 text-xs font-bold text-white hover:bg-indigo-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSending ? "Processing..." : "Checkout"}
          </button>
        </div>
      </div>
    </div>
  )
}