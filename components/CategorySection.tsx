import ProductCard from "./ProductCard"

export default function CategorySection({
  id,
  title,
  items
}: {
  id: string
  title: string
  items: string[]
}) {
  return (
    <div id={id} className="mt-16 scroll-mt-24">
      <h3 className="text-white text-xl font-semibold mb-6">
        {title}
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <ProductCard key={i} name={item} />
        ))}
      </div>
    </div>
  )
}