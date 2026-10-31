"use client"
import ProductCard from "./ProductCard"
import ProductPopup from "./ProductPopup"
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

const themes: Record<string, { block: string; tints: string[] }> = {
  yarn: { block: "bg-butter", tints: ["bg-sage", "bg-blush", "bg-sky", "bg-lavender", "bg-mint"] },
  fabric: { block: "bg-lavender", tints: ["bg-sky", "bg-butter", "bg-mint", "bg-blush"] },
  clothing: { block: "bg-sky", tints: ["bg-butter", "bg-blush", "bg-sage", "bg-lavender", "bg-mint"] },
}

const fallback = { block: "bg-sage", tints: ["bg-blush", "bg-sky", "bg-butter", "bg-lavender"] }

const columns: Record<number, string> = {
  1: "lg:grid-cols-3",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
}

export default function CategorySection({ id, title, items }: { id: string; title: string; items: Product[] }) {
  const [selected, setSelected] = useState<{ product: Product; tint: string } | null>(null)
  const theme = themes[id] ?? fallback

  return (
    <section id={id} className="scroll-mt-20 px-3 pt-3 sm:px-4">
      <div className={`mx-auto max-w-6xl rounded-[2rem] ${theme.block} p-5 sm:p-8 lg:p-10`}>
        <div className="flex items-baseline justify-between gap-4 px-1">
          <h3 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            {title}
          </h3>
        </div>
        <div className={`mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-4 ${columns[items.length] ?? "lg:grid-cols-4"}`}>
          {items.map((item, i) => {
            const tint = theme.tints[i % theme.tints.length]
            return (
              <ProductCard key={i} product={item} tint={tint} wide={items.length <= 2} onOpen={() => setSelected({ product: item, tint })} />
            )
          })}
        </div>
        {selected && (
          <ProductPopup product={selected.product} tint={selected.tint} onClose={() => setSelected(null)} />
        )}
      </div>
    </section>
  )
}
