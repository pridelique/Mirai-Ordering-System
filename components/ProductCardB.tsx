/* type Product = {
  name: string
  price: number
  image: string
  description: string
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-gray-800 p-4 rounded-xl text-white text-sm hover:scale-105 transition max-w-[260px] w-full">
      
      <img
        src={product.image}
        className="w-full h-36 object-cover rounded-md mb-3"
      />

      <h3 className="text-xs font-semibold text-white">
        {product.name}
      </h3>

      <p className="mt-2 text-gray-400 tracking-tight text-[10px]">
        {product.description}
      </p>

      <p className="mt-2 text-xs font-semibold text-indigo-400 text-right">
        ฿{product.price}
      </p>

    </div>
  )
}*/

/*type Product = {
  name: string
  price: number
  image: string
  description: string
}

export default function ProductCard({ product }: { product: Product }) {
  return (
<div className="bg-gray-800 rounded-lg overflow-hidden text-white text-sm hover:scale-105 transition max-w-[220px] w-full">      
    <img src={product.image} className="w-full h-36 object-cover" />
      <div className="p-3">
        <h3 className="text-xs font-semibold text-white">
          {product.name}
        </h3>

        <p className="mt-2 text-gray-400 tracking-tight text-[10px]">
          {product.description}
        </p>

        <p className="mt-2 text-xs font-semibold text-indigo-400 text-right">
          ฿{product.price}
        </p>
      </div>
    </div>
  )
} */