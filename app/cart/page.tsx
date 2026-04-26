"use client"

import Image from "next/image"
import Link from "next/link"

export default function CartPage() {
  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex items-start justify-between">
          <h1 className="text-2xl font-bold text-gray-900">
            Shopping Cart
          </h1>

          <Link
            href="/"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            Continue Shopping →
          </Link>
        </div>

        {/* Cart items */}
        <div className="mt-10">
          <ul role="list" className="divide-y divide-gray-200">

            <li className="flex py-6">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border border-gray-200">
                <Image
                  src="/product1.jpg"
                  alt="product"
                  width={96}
                  height={96}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="ml-4 flex flex-1 flex-col">
                <div className="flex justify-between text-base font-medium text-gray-900">
                  <h3>Cotton Yarn</h3>
                  <p>$90.00</p>
                </div>

                <p className="mt-1 text-sm text-gray-500">
                  Premium cotton material
                </p>

                <div className="flex flex-1 items-end justify-between text-sm">
                  <p className="text-gray-500">Qty 1</p>

                  <button className="font-medium text-indigo-600 hover:text-indigo-500">
                    Remove
                  </button>
                </div>
              </div>
            </li>

          </ul>
        </div>

        {/* Summary */}
        <div className="mt-10 border-t border-gray-200 py-6">
          <div className="flex justify-between text-base font-medium text-gray-900">
            <p>Subtotal</p>
            <p>$90.00</p>
          </div>

          <p className="mt-1 text-sm text-gray-500">
            Shipping and taxes calculated at checkout.
          </p>

          <div className="mt-6">
            <button className="w-full rounded-md bg-indigo-600 px-6 py-3 text-base font-medium text-white hover:bg-indigo-700">
              Checkout
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}