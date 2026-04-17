import { useState } from "react"

type Product = {
  name: string
  price: number
  image: string
  description: string
}

export default function ProductCard({ product }: { product: Product }) {
  const [qty, setQty] = useState(1)

  return (
    <div className="bg-gray-800 p-4 rounded-lg text-white text-sm transition max-w-[260px] w-full border border-gray-700 hover:border-gray-400">
      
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

      <p className="mt-2 text-gray-400 tracking-tight text-[10px]">
        {product.description}
      </p>

      {/* 🔹 quantity + button */}
      <div className="mt-4 flex items-center gap-2">

        {/* button */}
        <button className="flex-1 font-bold text-[10px] py-1.5 rounded-sm bg-indigo-500 hover:bg-indigo-400 transition">
          Add to cart
        </button>

        {/* quantity */}
        <div className="bg-gray-700 flex items-center border border-gray-600 rounded-md overflow-hidden text-[10px]">
          <button
            onClick={() => setQty(Math.max(1, qty - 1))}
            className="px-2 py-1.5 hover:bg-gray-600 hover:font-bold"
          >
            -
          </button>

          <span className="px-3 font-bold">{qty}</span>

          <button
            onClick={() => setQty(qty + 1)}
            className="px-2 py-1.5 hover:bg-gray-600 hover:font-bold"
          >
            +
          </button>
        </div>


      </div>

    </div>
  )
}