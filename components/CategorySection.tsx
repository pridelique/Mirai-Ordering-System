import ProductCard from "./ProductCard"
import ProductPopup from "./ProductPopup"
import {useState} from "react"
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

export default function CategorySection({
  id,
  title,
  items
}: {
  id: string
  title: string
  items: Product[]
}) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  return (
    <div id={id} className="scroll-mt-24">
      <div className="max-w-7xl mx-auto px-10 lg:px-16">

        <p className="text-gray-400 mt-2 text-xs sm:text-sm text-left ml-4 tracking-tight">
          {title}
        </p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center mb-8">
          {items.map((item, i) => (
            <ProductCard key={i} product={item} onOpen={() => setSelectedProduct(item)}/>
          ))}
        </div>
        {selectedProduct && (
          <ProductPopup
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}

      </div>
    </div>
  )
}