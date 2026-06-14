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
    const [qty, setQty] = useState(0)

    const hasQty = qty > 0
    const [selectedSubProduct, setSelectedSubProduct] =
        useState<SubProduct | null>(null)
    useEffect(() => {
        if (product.products?.length) {
        setSelectedSubProduct(product.products[0])
        }
    }, [product])

    return (
    <div className="fixed max-h-1xl inset-0 z-50 bg-black/70 flex items-center justify-center p-10">
      <div className="bg-gray-900 rounded-xl w-full md:max-w-2xl p-8 relative border border-gray-600">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          ✕
        </button>

        <div className="grid sm:grid-cols-2 gap-1 sm:gap-4">

          <div  className="flex items-center justify-center">
            <img
              src={selectedSubProduct?.image || product.image}
              className="w-full h-40 sm:h-80 object-cover rounded-lg"
            />
          </div>

          <div>

            <p className="sm:ml-5 mt-2 sm:mt-0 text-xs sm:text-sm text-left text-gray-300">
              {product.description}
            </p>

            <h2 className="sm:ml-5 text-2xl sm:text-3xl text-left font-semibold tracking-tight text-white">
              {product.name}
            </h2>

            <div className="sm:ml-5 mt-3">
              <p className="text-xs sm:text-sm text-left mb-2">
                Select Product
              </p>

              <div className="flex flex-wrap gap-2">
                {product.products?.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => setSelectedSubProduct(item)}
                    className={`
                      px-2 py-1.5  text-sm border text-[10px] rounded-sm transition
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

            <div className="sm:ml-5 mt-6">
              <p className="text-xl font-semibold text-indigo-400">
                ฿{selectedSubProduct?.price ?? product.price}
              </p>
            </div>

            <div className="sm:ml-5 mt-4 flex items-center gap-2">

                {/* Add to cart */}
                <button
                onClick={() => setQty(1)}
                className={`
                    flex-1 font-bold text-[10px] py-1.5 rounded-sm transition
                    ${hasQty
                    ? "bg-indigo-500 hover:bg-indigo-400"
                    : "bg-gray-700 text-gray-400 cursor-pointer hover:bg-gray-600"
                    }
                `}
                >
                {hasQty ? "Add to cart" : "Select quantity"}
                </button>

                {/* quantity */}
                <div className={`
                flex items-center border rounded-md overflow-hidden text-[10px]
                ${hasQty ? "border-gray-600 bg-gray-700" : "border-gray-700 bg-gray-800 opacity-60"}
                `}>
                <button
                    onClick={() => setQty(Math.max(0, qty - 1))}
                    className="px-2 py-1.5 hover:bg-gray-600"
                >
                    -
                </button>

                <span className="w-8 flex items-center justify-center font-bold">
                    {qty}
                </span>

                <button
                    onClick={() => setQty(qty + 1)}
                    className="px-2 py-1.5 hover:bg-gray-600"
                >
                    +
                </button>
                </div>

            </div>
        </div>
        </div>
      </div>
    </div>
  )
 }