import { useState } from "react"

type Product = {
  name: string
  price: number
  image: string
  description: string
  products?: [string, number][]}

export default function ProductCard({ product }: { product: Product }) {
  const [qty, setQty] = useState(0)

  const hasQty = qty > 0

  return (
    <div className="bg-gray-800 p-4 rounded-lg text-white text-sm transition max-w-[300px] w-full border border-gray-600 hover:border-gray-400">
      
      <img
        src={product.image}
        className="w-full h-36 object-cover rounded-md mb-3"
      />

      <div className="flex items-center justify-between mt-2">
        <h3 className="text-xs font-semibold text-white">
          {product.name}
        </h3>

        <p className="text-xs font-semibold text-indigo-400">
          ฿{product.price}
        </p>
      </div>

      <p className="mt-2 text-gray-400 tracking-tight text-[10px] h-6">
        {product.description}
      </p>

      {/* 🔹 bottom */}
      <div className="mt-4 flex items-center gap-2">

        {/* Add to cart */}
        <button
          onClick={() => setQty(1)}
          className={`
            flex-1 font-bold text-[10px] py-1.5 rounded-sm transition
            ${hasQty
              ? "bg-indigo-500 hover:bg-indigo-400"
              : "bg-gray-700 text-gray-400 cursor-pointer hover:bg-gray-600"
            }
          `}
        >
          {hasQty ? "Add to cart" : "Select quantity"}
        </button>

        {/* quantity */}
        <div className={`
          flex items-center border rounded-md overflow-hidden text-[10px]
          ${hasQty ? "border-gray-600 bg-gray-700" : "border-gray-700 bg-gray-800 opacity-60"}
        `}>
          <button
            onClick={() => setQty(Math.max(0, qty - 1))}
            className="px-2 py-1.5 hover:bg-gray-600"
          >
            -
          </button>

          <span className="w-8 flex items-center justify-center font-bold">
            {qty}
          </span>

          <button
            onClick={() => setQty(qty + 1)}
            className="px-2 py-1.5 hover:bg-gray-600"
          >
            +
          </button>
        </div>

      </div>

    </div>
  )
}