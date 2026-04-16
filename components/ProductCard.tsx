type Product = {
  name: string
  price: number
  image: string
  description: string
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-gray-800 p-4 rounded-xl text-white text-sm hover:scale-105 transition">
      
      <img src={product.image} className="rounded-md mb-3" />

      <h3 className="font-semibold">
        {product.name}
      </h3>

      <p className="text-gray-400 text-xs mt-1">
        {product.description}
      </p>

      <p className="mt-2 font-semibold">
        ฿{product.price}
      </p>

    </div>
  )
}