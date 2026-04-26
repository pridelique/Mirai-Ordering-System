export default function CartPage() {
  return (
    <div className="min-h-screen bg-gray-800 text-white pt-24 pb-12">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="text-center border-b border-gray-600 pb-6">
          <h2 className="text-xs sm:text-sm font-semibold text-indigo-400">
            Mirai Textile
          </h2>

          <p className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Shopping Cart
          </p>

          <p className="mt-3 text-xs sm:text-sm text-gray-300 tracking-tight">
            Review your selected products before checkout.
          </p>
        </div>

        {/* CART LIST */}
        <div className="mt-10 rounded-2xl border border-gray-600 bg-gray-900 p-6 shadow-lg">
          <ul className="divide-y divide-gray-700">

            {/* ITEM 1 */}
            <li className="flex py-6">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border border-gray-700">
                <img
                  src="https://tailwindcss.com/plus-assets/img/ecommerce-images/shopping-cart-page-04-product-01.jpg"
                  alt="product"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="ml-4 flex flex-1 flex-col">
                <div className="flex justify-between text-xs font-semibold text-white">
                  <h3>Throwback Hip Bag</h3>
                  <p className="text-indigo-400">฿90</p>
                </div>

                <p className="mt-1 text-[10px] text-gray-400 tracking-tight">
                  Salmon
                </p>

                <div className="flex flex-1 items-end justify-between">
                  <p className="text-[10px] text-gray-400">Qty 1</p>

                  <button className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 transition">
                    Remove
                  </button>
                </div>
              </div>
            </li>

            {/* ITEM 2 */}
            <li className="flex py-6">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border border-gray-700">
                <img
                  src="https://tailwindcss.com/plus-assets/img/ecommerce-images/shopping-cart-page-04-product-02.jpg"
                  alt="product"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="ml-4 flex flex-1 flex-col">
                <div className="flex justify-between text-xs font-semibold text-white">
                  <h3>Medium Stuff Satchel</h3>
                  <p className="text-indigo-400">฿32</p>
                </div>

                <p className="mt-1 text-[10px] text-gray-400 tracking-tight">
                  Blue
                </p>

                <div className="flex flex-1 items-end justify-between">
                  <p className="text-[10px] text-gray-400">Qty 1</p>

                  <button className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 transition">
                    Remove
                  </button>
                </div>
              </div>
            </li>

            {/* ITEM 3 */}
            <li className="flex py-6">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border border-gray-700">
                <img
                  src="https://tailwindcss.com/plus-assets/img/ecommerce-images/shopping-cart-page-04-product-03.jpg"
                  alt="product"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="ml-4 flex flex-1 flex-col">
                <div className="flex justify-between text-xs font-semibold text-white">
                  <h3>Zip Tote Basket</h3>
                  <p className="text-indigo-400">฿140</p>
                </div>

                <p className="mt-1 text-[10px] text-gray-400 tracking-tight">
                  White and Black
                </p>

                <div className="flex flex-1 items-end justify-between">
                  <p className="text-[10px] text-gray-400">Qty 1</p>

                  <button className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 transition">
                    Remove
                  </button>
                </div>
              </div>
            </li>

          </ul>
        </div>

        {/* SUMMARY */}
        <div className="mt-8 rounded-2xl border border-gray-600 bg-gray-900 p-6 shadow-lg">

          <div className="flex justify-between items-center text-xs font-semibold text-white">
            <p>Subtotal</p>
            <p className="text-indigo-400">฿262</p>
          </div>

          <p className="mt-1 text-[10px] tracking-tight text-gray-400">
            Shipping and taxes calculated at checkout.
          </p>

          <button className="mt-5 w-full rounded-md bg-indigo-500 py-2 text-xs font-bold text-white hover:bg-indigo-400 transition">
            Checkout
          </button>

          <div className="mt-4 flex justify-center text-center">
            <p className="text-[10px] tracking-tight text-gray-400">
              or{" "}
              <a
                href="/"
                className="font-bold text-indigo-400 hover:text-indigo-300 transition"
              >
                Continue Shopping →
              </a>
            </p>
          </div>

        </div>

      </div>
    </div>
  )
}