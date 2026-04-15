"use client"
import SearchBar from "@/components/SearchBar"

export default function Product() {
  return (
    <div id="product" className="bg-gray-900 py-10">
      <div className="mx-auto max-w-7xl px-6">

        {/* 🔹 Title */}
        <div className="mb-8">
          <h2 className="text-white font-semibold text-2xl sm:text-3xl text-left sm:text-center tracking-tight">
            Our Products
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-left sm:text-center text-gray-300 tracking-tight">
            Search and order here.
          </p>
        </div>

        {/* 🔹 Search */}
        <div className="mb-10 flex justify-start sm:justify-center">
            <SearchBar />
        </div>

      </div>
    </div>
  )
}