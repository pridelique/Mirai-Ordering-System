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
    <div id={id} className="scroll-mt-24 sm:ml-20 sm:mr-20 md:ml-0 md:mr-0">
      <div className="max-w-3xl mx-auto px-5">

        <p className="text-gray-400 mt-10 text-xs sm:text-sm text-left sm:text-center ml-1">
          {title}
        </p>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center lg:gap-10 mb-12">
          {items.map((item, i) => (
            <ProductCard key={i} product={item} />
          ))}
        </div>

      </div>
    </div>
  )
}