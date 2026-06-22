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
      const response = await fetch(`/api/checkout?email=${session.user.email}`)
      if (response.ok) {
        const data = await response.json()
        setCart(data.items || [])
      }
    } catch (err) {
      console.error(err)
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
    const itemId = Date.now().toString() + "_" + (session?.user?.email || "Guest");
    
    setCart((prevCart) => {
      const existing = prevCart.find((i) => i.name === item.name)
      if (existing) {
        return prevCart.map((i) =>
          i.name === item.name ? { ...i, quantity: i.quantity + qty } : i
        )
      }
      return [...prevCart, { ...item, id: itemId, quantity: qty }]
    })

    try {
      await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add",
          id: itemId,
          email: session?.user?.email || "Guest",
          items: [{ ...item, quantity: qty }],
          total: item.price * qty,
          status: "pending"
        })
      })
    } catch (error) {
      console.error(error)
    }
  }

  const removeFromCart = async (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id))

    try {
      await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_status",
          id: id,
          status: "canceled"
        })
      })
    } catch (error) {
      console.error(error)
    }
  }

  const clearCart = () => setCart([])

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used within a CartProvider")
  return context
}