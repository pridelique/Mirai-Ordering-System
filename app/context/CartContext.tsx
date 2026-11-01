"use client"
import { createContext, useContext, useState, ReactNode, useEffect } from "react"
import { useSession } from "next-auth/react"

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "id" | "quantity">, qty: number) => Promise<void>;
  removeFromCart: (id: string) => Promise<void>;
  checkout: () => Promise<void>;
  clearCart: () => void;
  fetchCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const { data: session } = useSession()

  const fetchCart = async () => {
    if (!session?.user?.email) return
    try {
      const res = await fetch("/api/cart")
      if (!res.ok) throw new Error("Failed to load cart")
      const data = await res.json()
      setCart(
        data.map((row: any) => ({
          id: row.id.toString(),
          name: row.item_name,
          price: Number(row.price),
          image: row.image,
          quantity: Number(row.quantity)
        }))
      )
    } catch (err) {
      console.error("Fetch Cart Error:", err)
    }
  }

  useEffect(() => {
    if (session?.user?.email) {
      fetchCart()
    } else {
      setCart([])
    }
  }, [session])

  const addToCart = async (item: Omit<CartItem, "id" | "quantity">, qty: number) => {
    if (!session?.user?.email) return alert("กรุณาล็อกอินก่อนเพิ่มสินค้าครับ")

    setCart((prevCart) => {
      const existing = prevCart.find((i) => i.name === item.name)
      if (existing) {
        return prevCart.map((i) =>
          i.name === item.name ? { ...i, quantity: i.quantity + qty } : i
        )
      }
      return [...prevCart, { ...item, id: "temp_" + Date.now(), quantity: qty }]
    })

    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: item.name, price: item.price, image: item.image, qty }),
      })
      if (!res.ok) throw new Error("Failed to add item")
    } catch (error) {
      console.error("Add to Cart Error detail:", error)
    } finally {
      fetchCart()
    }
  }

  const removeFromCart = async (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id))

    try {
      const res = await fetch("/api/cart", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      })
      if (!res.ok) throw new Error("Failed to remove item")
    } catch (error) {
      console.error("Remove Error:", error)
      fetchCart()
    }
  }

  const checkout = async () => {
    setCart([])
  }

  const clearCart = () => setCart([])

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, checkout, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used within a CartProvider")
  return context
}
