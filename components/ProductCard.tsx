import { useState } from "react"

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

export default function ProductCard({ product, onOpen, 

  }: { 
    product: Product 
    onOpen: () => void }) {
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
      <div className="mt-4 flex items-center gap-2">
      <button
          onClick={onOpen}
          className="
            flex-1 font-bold text-[10px] py-2 rounded-sm transition
            bg-gray-700 text-gray-400 cursor-pointer hover:bg-gray-600"
        >
          More Information
        </button>
        </div>
    </div>
  )
}