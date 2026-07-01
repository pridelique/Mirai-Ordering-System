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
  onClose,
}: {
  product: Product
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
      <div className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-10">
      
      <div className="bg-gray-800 rounded-lg w-full md:max-w-2xl p-6 sm:p-8 relative border border-gray-600 hover:border-gray-400 text-white text-sm transition-all duration-200 shadow-xl">
        
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors text-md focus:outline-none"
        >
          ✕
        </button>

        <div className="gap-6 grid sm:grid-cols-2">
          <div className="flex items-center justify-center">
            <img 
              src={selectedSubProduct?.image || product.image} 
              className="w-full h-48 sm:h-72 object-cover rounded-lg border border-gray-700 shadow-inner" 
              alt={product.name}
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <p className="text-[11px] text-gray-400 tracking-tight mb-1">
                {product.description}
              </p>
              
              <h2 className="text-2xl font-semibold tracking-tight text-white mb-4">
                {product.name}
              </h2>

              {product.products && product.products.length > 0 && (
                <div className="mt-3">
                  <label className="text-sm text-gray-300 block tracking-tight mb-2">
                    Select Product
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.products.map((item) => {
                      const isSelected = selectedSubProduct?.name === item.name
                      return (
                        <button
                          key={item.name}
                          onClick={() => setSelectedSubProduct(item)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all duration-200 focus:outline-none ${
                            isSelected
                              ? "bg-indigo-500 border-indigo-500 text-white shadow-sm"
                              : "bg-gray-700 border-gray-600 text-gray-300 hover:border-gray-400 hover:text-white"
                          }`}
                        >
                          {item.name}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-baseline justify-between border-t border-gray-700/50 pt-3">
                <span className="text-xs text-gray-400">Total Price</span>
                <p className="text-xl font-semibold text-indigo-400">
                  ฿{(selectedSubProduct?.price ?? product.price) * qty}
                </p>
              </div>

              <div className="flex items-center gap-3">
                
                <div className="flex items-center border border-gray-600 bg-gray-700 rounded-lg overflow-hidden h-10 transition-colors duration-200 hover:border-gray-400">
                  <button 
                    type="button"
                    onClick={() => setQty(Math.max(0, qty - 1))} 
                    className="px-3 h-full hover:bg-gray-600 text-gray-300 hover:text-white transition-colors font-semibold"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-semibold text-sm select-none">
                    {qty}
                  </span>
                  <button 
                    type="button"
                    onClick={() => setQty(qty + 1)} 
                    className="px-3 h-full hover:bg-gray-600 text-gray-300 hover:text-white transition-colors font-semibold"
                  >
                    +
                  </button>
                </div>

                <button 
                  onClick={handleConfirmAdd} 
                  disabled={qty === 0} 
                  className={`flex-1 h-10 rounded-lg bg-indigo-500 px-4 text-sm font-semibold text-white shadow hover:bg-indigo-400 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:bg-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed disabled:opacity-50`}
                >
                  Add to cart
                </button>
              </div>

              <div className="text-center text-[10px] pt-1">
                <button 
                  type="button"
                  onClick={onClose}
                  className="text-gray-400 hover:text-white transition-colors focus:outline-none bg-transparent border-0 cursor-pointer"
                >
                  ← Cancel & Go Back
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  )
}