"use client"
import { createContext, useContext, useState, ReactNode, useEffect } from "react"
import { useSession } from "next-auth/react"
import { supabase } from "@/app/lib/supabase" 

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
      const { data, error } = await supabase
        .from("cart")
        .select("*")
        .eq("user_email", session.user.email)
        .eq("status", "pending")

      if (error) throw error

      if (data) {
        const formattedItems = data.map((row: any) => ({
          id: row.id.toString(),
          name: row.item_name,
          price: Number(row.price),
          image: row.image,
          quantity: Number(row.quantity)
        }))
        setCart(formattedItems)
      }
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
      const { data: cartItems, error } = await supabase
        .from("cart")
        .select("*")
        .eq("user_email", session.user.email)
        .eq("item_name", item.name)
        .eq("status", "pending")

      if (error) throw error
      const existingData = cartItems && cartItems.length > 0 ? cartItems[0] : null

      if (existingData) {
        // ถ้ามีอยู่แล้ว ให้ทำการอัปเดตบวกจำนวนเพิ่มเข้าไป
        const { error: updateError } = await supabase
          .from("cart")
          .update({ quantity: existingData.quantity + qty })
          .eq("id", existingData.id)
        
        if (updateError) throw updateError
      } else {
        const { error: insertError } = await supabase.from("cart").insert([
          {
            user_email: session.user.email,
            item_name: item.name,
            price: item.price,
            quantity: qty,
            image: item.image,
            status: "pending"
          }
        ])

        if (insertError) throw insertError
      }
      

      fetchCart()
    } catch (error) {
      console.error("Add to Cart Error detail:", error)
    }
  }

  const removeFromCart = async (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id))

    try {
      const { error } = await supabase
        .from("cart")
        .update({ status: "canceled" })
        .eq("id", id)

      if (error) throw error
    } catch (error) {
      console.error("Remove Error:", error)
    }
  }

  const checkout = async () => {
    if (!session?.user?.email || cart.length === 0) return

    try {
      const { error } = await supabase
        .from("cart")
        .update({ status: "completed" })
        .eq("user_email", session.user.email)
        .eq("status", "pending")

      if (error) throw error
      
      setCart([]) 
    } catch (error) {
      console.error("Checkout Error:", error)
      throw error
    }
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