"use client"
import { useEffect, useState } from "react"
import { useCart } from "@/app/context/CartContext"

type SubProduct = {
  name: string
  price: number
  image: string
}
type Product = {
  name: string
  price: number
  image: string
  description: string
  products?: SubProduct[]
}

export default function ProductPopup({
  product,
  tint = "bg-sage",
  onClose,
}: {
  product: Product
  tint?: string
  onClose: () => void
}) {
  const [qty, setQty] = useState(1)
  const { addToCart } = useCart()
  const [selectedSubProduct, setSelectedSubProduct] = useState<SubProduct | null>(null)

  useEffect(() => {
    if (product.products?.length) {
      setSelectedSubProduct(product.products[0])
    }
  }, [product])

  const handleConfirmAdd = async () => {
    if (qty <= 0) return

    const itemData = {
      name: selectedSubProduct ? selectedSubProduct.name : product.name,
      price: selectedSubProduct ? selectedSubProduct.price : product.price,
      image: selectedSubProduct ? selectedSubProduct.image : product.image,
    }

    await addToCart(itemData, qty)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/35 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="relative grid max-h-[92vh] w-full overflow-y-auto rounded-t-[2rem] bg-surface p-2.5 text-ink shadow-[0_24px_60px_-24px_rgba(31,42,39,0.5)] sm:max-w-3xl sm:grid-cols-2 sm:rounded-[2rem]"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-paper text-ink-soft transition-colors hover:bg-ink hover:text-white"
        >
          ✕
        </button>

        <div className={`flex items-center justify-center rounded-3xl ${tint}`}>
          <img 
            key={selectedSubProduct?.image || product.image}
            src={selectedSubProduct?.image || product.image} 
            className="tile-in h-56 w-full object-contain p-4 sm:h-full sm:min-h-[24rem]" 
            alt={product.name}
          />
        </div>

        <div className="flex flex-col p-5 sm:p-7">
          <p className="text-sm text-ink-soft">
            {product.description}
          </p>
          
          <h2 className="mt-1 pr-10 font-display text-4xl font-medium leading-tight tracking-tight">
            {product.name}
          </h2>

          {product.products && product.products.length > 0 && (
            <div className="mt-7">
              <p className="mb-2.5 text-sm font-medium text-ink">
                Select Product
              </p>
              <div className="flex flex-wrap gap-2">
                {product.products.map((item) => {
                  const isSelected = selectedSubProduct?.name === item.name
                  return (
                    <button
                      key={item.name}
                      onClick={() => setSelectedSubProduct(item)}
                      aria-pressed={isSelected}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                        isSelected
                          ? "bg-ink font-medium text-white"
                          : "bg-paper text-ink-soft hover:text-ink"
                      }`}
                    >
                      {item.name}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <div className="mt-auto pt-8">
            <div className="flex items-baseline justify-between rounded-2xl bg-paper px-4 py-3">
              <span className="text-sm text-ink-soft">Total Price</span>
              <p className="font-display text-3xl font-medium tabular-nums">
                ฿{(selectedSubProduct?.price ?? product.price) * qty}
              </p>
            </div>

            <div className="mt-3 flex items-center gap-2.5">
              <div className="flex h-12 items-center rounded-full bg-paper">
                <button 
                  type="button"
                  onClick={() => setQty(Math.max(0, qty - 1))} 
                  className="h-full cursor-pointer rounded-l-full px-4 text-ink-soft transition-colors hover:text-ink"
                >
                  -
                </button>
                <span className="w-8 select-none text-center text-sm font-semibold tabular-nums">
                  {qty}
                </span>
                <button 
                  type="button"
                  onClick={() => setQty(qty + 1)} 
                  className="h-full cursor-pointer rounded-r-full px-4 text-ink-soft transition-colors hover:text-ink"
                >
                  +
                </button>
              </div>

              <button 
                onClick={handleConfirmAdd} 
                disabled={qty === 0} 
                className="h-12 flex-1 cursor-pointer rounded-full bg-ink px-5 text-sm font-semibold text-white transition-[background-color,transform] hover:bg-loom active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Add to cart
              </button>
            </div>

            <div className="pt-4 text-center">
              <button 
                type="button"
                onClick={onClose}
                className="cursor-pointer text-[13px] text-ink-faint transition-colors hover:text-ink"
              >
                ← Cancel & Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
