import ProductCard from "./ProductCard"

type Product = {
  name: string
  price: number
  image: string
  description: string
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
  return (
    <div id={id} className="mt-16 scroll-mt-24">
      <h3 className="text-white text-xl font-semibold mb-6">
        {title}
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {items.map((item, i) => (
        <ProductCard key={i} product={item} />
        ))}
      </div>
    </div>
  )
}