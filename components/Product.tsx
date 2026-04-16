"use client"
import SearchBar from "@/components/SearchBar"
import CategorySection from "@/components/CategorySection"

export default function Product() {
  return (
  <>
    <div id="product" className="bg-gray-900 py-10">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-5">
          <h2 className="text-white font-semibold text-2xl sm:text-3xl text-left sm:text-center tracking-tight">
            Our Products
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-left sm:text-center text-gray-300 tracking-tight">
            Search and order here.
          </p>
        </div>

        <div className="mt-2 flex justify-start sm:justify-center">
          <SearchBar />
        </div>

      </div>
    </div>

    <CategorySection
      id="yarn"
      title="เส้นด้าย"
      items={["Cotton Yarn", "Polyester Yarn"]}
    />

    <CategorySection
      id="fabric"
      title="ผ้าทอ / ผ้าถัก"
      items={["Cotton Fabric"]}
    />

    <CategorySection
      id="clothing"
      title="เสื้อผ้าสำเร็จรูป"
      items={["T-shirt"]}
    />
  </>
  )
}