"use client"
 import { useEffect, useState } from "react"

 type SubProduct = {
    name: string
    price: number
    image:string
 }
 type Product = {
    name: string
    price: number
    image: string
    description: string
    products?: SubProduct[]
 }
 export default function ProductPopup({
    product,
    onClose,
 }: {
    product:Product
    onClose: ()=>void
 }) {
    const [qty, setQty] = useState(1)
    const [selectedSubProduct, setSelectedSubProduct] =
        useState<SubProduct | null>(null)
    useEffect(() => {
        if (product.products?.length) {
        setSelectedSubProduct(product.products[0])
        }
    }, [product])

    return (
    <div className="fixed max-h-1xl inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl w-full md:max-w-2xl p-6 relative border border-gray-600">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <img
              src={selectedSubProduct?.image || product.image}
              className="w-full h-40 object-cover rounded-lg"
            />
          </div>

          <div>

            <h2 className="text-2xl font-bold text-white">
              {product.name}
            </h2>

            <p className="text-gray-400 mt-2">
              {product.description}
            </p>

            <div className="mt-4">
              <p className="text-sm text-gray-300 mb-2">
                Select Product
              </p>

              <div className="flex flex-wrap gap-2">
                {product.products?.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => setSelectedSubProduct(item)}
                    className={`
                      px-3 py-2 rounded-md text-sm border transition
                      ${
                        selectedSubProduct?.name === item.name
                          ? "bg-indigo-500 border-indigo-500 text-white"
                          : "bg-gray-800 border-gray-700 text-gray-300"
                      }
                    `}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-2xl font-bold text-indigo-400">
                ฿{selectedSubProduct?.price ?? product.price}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3">

              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-10 h-10 rounded-md bg-gray-800 text-white"
              >
                -
              </button>

              <span className="w-12 text-center text-white font-bold">
                {qty}
              </span>

              <button
                onClick={() => setQty(qty + 1)}
                className="w-10 h-10 rounded-md bg-gray-800 text-white"
              >
                +
              </button>

            </div>

            <button
              className="mt-6 w-full bg-indigo-500 hover:bg-indigo-400 text-white font-semibold py-3 rounded-lg transition"
            >
              Add To Cart
            </button>

          </div>
        </div>
      </div>
    </div>
  )
 }