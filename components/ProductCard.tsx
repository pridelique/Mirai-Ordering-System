type Product = {
  name: string
  price: number
  image: string
  description: string
}

export default function ProductCard({ product }: { product: Product }) {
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
      <div className="mt-3 flex justify-end">
        <button className="font-semibold text-[10px] px-3 py-1.5 rounded-md bg-indigo-500 hover:bg-indigo-400 transition">
          Add to cart
        </button>
      </div>


    </div>
  )
}