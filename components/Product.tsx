"use client"
import SearchBar from "@/components/SearchBar"
import CategorySection from "@/components/CategorySection"

export default function Product() {
  return (
    <>
      <div id="product" className="bg-gray-900 mt-8 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-4">
            <h2 className="text-white font-semibold text-2xl sm:text-3xl text-left sm:text-center tracking-tight">
              Our Products
            </h2>
          </div>

          <div className="flex justify-start sm:justify-center">
            <SearchBar />
          </div>

        </div> 
      </div>
      

      {/* --- 1. YARN SECTION --- */}
      <CategorySection
        id="yarn"
        title="เส้นด้าย (Yarn)"
        items={[
          {
            name: "Cotton Yarn",
            price: 0,
            image: "/temp.png",
            description: "ด้ายฝ้ายธรรมชาติ",
            products: [
              { name: "OE Yarn เบอร์ 7", price: 0, image: "/temp.png" },
              { name: "OE Yarn เบอร์ 10", price: 0, image: "/temp.png" },
              { name: "Ring Card Yarn เบอร์ 10", price: 0, image: "/temp.png" },
              { name: "Ring Card Yarn เบอร์ 20", price: 0, image: "/temp.png" },
              { name: "Ring Combed Yarn เบอร์ 30", price: 0, image: "/temp.png" },
              { name: "Ring Combed Yarn เบอร์ 40", price: 0, image: "/temp.png" }
            ]
          },
          {
            name: "Polyester Yarn",
            price: 0,
            image: "/temp.png",
            description: "ด้ายโพลีเอสเตอร์",
            products: [
              { name: "NE เบอร์ 20/1", price: 0, image: "/temp.png" },
              { name: "NE เบอร์ 30/1", price: 0, image: "/temp.png" },
              { name: "NE เบอร์ 40/1", price: 0, image: "/temp.png" }
            ]
          },
          {
            name: "Poly DIY Yarn",
            price: 0,
            image: "/temp.png",
            description: "ด้ายโพลี DIY",
            products: [
              { name: "DIY 50/72", price: 0, image: "/temp.png" },
              { name: "DIY 75/72", price: 0, image: "/temp.png" },
              { name: "DIY 150/144", price: 0, image: "/temp.png" },
              { name: "DIY Doped Dyed 75/72", price: 0, image: "/temp.png" },
              { name: "DIY Doped Dyed 150/48", price: 0, image: "/temp.png" }
            ]
          },
          {
            name: "Recycled Yarn (RPET)",
            price: 0,
            image: "/temp.png",
            description: "ด้ายรีไซเคิล ผลิตจากขวดน้ำ PET Bottle",
            products: [
              { name: "DIY 50/72", price: 0, image: "/temp.png" },
              { name: "DIY 75/72", price: 0, image: "/temp.png" },
              { name: "DIY 75/72/2", price: 0, image: "/temp.png" }
            ]
          },
          {
            name: "Functional Yarn",
            price: 0,
            image: "/temp.png",
            description: "ด้ายพิเศษ",
            products: [
              { name: "Functional Yarn", price: 0, image: "/temp.png" }
            ]
          }
        ]}
      />

      {/* --- 2. FABRIC SECTION --- */}
      <CategorySection
        id="fabric"
        title="ผ้าทอ / ผ้าถัก (Fabric)"
        items={[
          {
            name: "Woven Fabric",
            price: 0,
            image: "/temp.png",
            description: "ผ้าทอ",
            products: [
              { name: "Woven Fabric", price: 0, image: "/temp.png" }
            ]
          },
          {
            name: "Knitted Fabric",
            price: 0,
            image: "/temp.png",
            description: "ผ้าถัก",
            products: [
              { name: "ผ้าเรียบ Poky Single Jersy", price: 0, image: "/temp.png" },
              { name: "ผ้าจูติ PIQUE", price: 0, image: "/temp.png" },
              { name: "ผ้าอินเตอร์ล็อค Interlock", price: 0, image: "/temp.png" },
              { name: "ผ้า Drytech (Cotton Poly)", price: 0, image: "/temp.png" }
            ]
          }
        ]}
      />

      {/* --- 3. CLOTHING SECTION --- */}
      <CategorySection
        id="clothing"
        title="เสื้อผ้าสำเร็จรูป (Clothing)"
        items={[
          {
            name: "T-shirt",
            price: 350,
            image: "/temp.png",
            description: "เสื้อคอกลม",
            products: [
              { name: "แบบ Cotton", price: 0, image: "/temp.png" },
              { name: "แบบ Poly", price: 0, image: "/temp.png" }
            ]
          },
          {
            name: "Drytech",
            price: 890,
            image: "/temp.png",
            description: "เสื้อโปโล",
            products: [
              { name: "Drytech เสื้อโปโล", price: 0, image: "/temp.png" }
            ]
          },
          {
            name: "Recycled Clothing",
            price: 890,
            image: "/temp.png",
            description: "เสื้อโปโลและเสื้อคอกลม",
            products: [
              { name: "เสื้อโปโล", price: 0, image: "/temp.png" },
              { name: "เสื้อคอกลม", price: 0, image: "/temp.png" }
            ]
          },
          {
            name: "Shirting Uniform",
            price: 890,
            image: "/temp.png",
            description: "เสื้อเชิ้ต",
            products: [
              { name: "เสื้อเชิ้ต", price: 0, image: "/temp.png" }
            ]
          },
          {
            name: "Custom Clothing",
            price: 890,
            image: "/temp.png",
            description: "เสื้อพิมพ์ลาย",
            products: [
              { name: "เสื้อพิมพ์ลาย Custom", price: 0, image: "/temp.png" }
            ]
          }
        ]}
      />
    </>
  )
}