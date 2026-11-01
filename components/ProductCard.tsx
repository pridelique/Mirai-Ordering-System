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

export default function ProductCard({ product, tint, wide = false, onOpen }: {
  product: Product
  tint: string
  wide?: boolean
  onOpen: () => void
}) {
  const prices = (product.products ?? []).map((p) => p.price).filter((p) => p > 0)
  const min = prices.length ? Math.min(...prices) : product.price
  const max = prices.length ? Math.max(...prices) : product.price
  const priceLabel = min === max ? `฿${min.toLocaleString()}` : `฿${min.toLocaleString()}–${max.toLocaleString()}`
  return (
    <article className="group flex flex-col rounded-3xl bg-surface p-2.5 sm:p-3">
      <button
        type="button"
        onClick={onOpen}
        tabIndex={-1}
        aria-hidden="true"
        className={`relative block cursor-pointer overflow-hidden rounded-2xl ${wide ? "aspect-[4/3] lg:aspect-[16/9]" : "aspect-[4/3]"} ${tint}`}
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.06] group-hover:-rotate-1"
        />
        <span className="absolute right-2 top-2 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold tabular-nums text-ink shadow-[0_2px_8px_-4px_rgba(31,42,39,0.3)]">
          {priceLabel}
        </span>
      </button>

      <div className="flex flex-1 flex-col px-1.5 pb-1 pt-3.5">
        <h4 className="text-[15px] font-semibold leading-snug text-ink">
          {product.name}
        </h4>
        <p className="mb-4 mt-1 text-[13px] leading-relaxed text-ink-soft">
          {product.description}
        </p>

        <button
          type="button"
          onClick={onOpen}
          className="mt-auto w-full cursor-pointer rounded-full bg-paper py-2.5 text-[13px] font-medium text-ink transition-colors group-hover:bg-ink group-hover:text-white"
        >
          More Information
        </button>
      </div>
    </article>
  )
}
