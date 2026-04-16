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
    <div id={id} className="scroll-mt-24 sm:ml-6 sm:mr-6 md:ml-0 md:mr-0">
      <div className="max-w-3xl mx-auto px-5">

        <h3 className="text-gray-400 mt-7 text-xs sm:text-sm text-left sm:text-center ml-1">
          {title}
        </h3>

        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center lg:gap-10">
          {items.map((item, i) => (
            <ProductCard key={i} product={item} />
          ))}
        </div>

      </div>
    </div>
  )
}