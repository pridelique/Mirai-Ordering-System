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

    <CategorySection
      id="yarn"
      title="เส้นด้าย (Yarn)"
      items={[
        {
          name: "Cotton Yarn",
          price: 0,
          image: "/temp.png",
          description: "ด้ายฝ้ายธรรมชาติ (สอบถามราคาก่อนสั่งซื้อ)",
          products: [
            "OE Yarn เบอร์ 7", "OE Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 20", "Ring Combed Yarn เบอร์ 30", "Ring Combed Yarn เบอร์ 40", 
          ]
        },
        {
          name: "Polyester Yarn",
          price: 0,
          image: "/temp.png",
          description: "ด้ายโพลีเอสเตอร์ (สอบถามราคาก่อนสั่งซื้อ)",
          products: [
            "OE Yarn เบอร์ 7", "OE Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 20", "Ring Combed Yarn เบอร์ 30", "Ring Combed Yarn เบอร์ 40", 
          ]
        },
        {
          name: "Poly DIY Yarn",
          price: 0,
          image: "/temp.png",
          description: "ด้ายโพลี DIY (สอบถามราคาก่อนสั่งซื้อ)",
          products: [
            "OE Yarn เบอร์ 7", "OE Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 20", "Ring Combed Yarn เบอร์ 30", "Ring Combed Yarn เบอร์ 40", 
          ]
        },
        {
          name: "Recycled yarn (RPET)",
          price: 0,
          image: "/temp.png",
          description: "ด้ายรีไซเคิล (สอบถามราคาก่อนสั่งซื้อ)",
          products: [
            "OE Yarn เบอร์ 7", "OE Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 20", "Ring Combed Yarn เบอร์ 30", "Ring Combed Yarn เบอร์ 40", 
          ]
        },
        {
          name: "Functional Yarn",
          price: 0,
          image: "/temp.png",
          description: "ด้ายพิเศษ (สอบถามราคาก่อนสั่งซื้อ)",
          products: [
            "OE Yarn เบอร์ 7", "OE Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 20", "Ring Combed Yarn เบอร์ 30", "Ring Combed Yarn เบอร์ 40", 
          ]}
      ]}
    />

    <CategorySection
      id="fabric"
      title="ผ้าทอ / ผ้าถัก (Fabric)"
      items={[
        {
          name: "Cotton Fabric",
          price: 250,
          image: "/temp.png",
          description: "ผ้าฝ้ายคุณภาพสูง สัมผัสนุ่ม ใส่สบาย เหมาะสำหรับเสื้อผ้าและงานแฟชั่น",
          products: [
            "OE Yarn เบอร์ 7", "OE Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 20", "Ring Combed Yarn เบอร์ 30", "Ring Combed Yarn เบอร์ 40", 
          ]
        },
        {
          name: "Knitted Fabric",
          price: 220,
          image: "/temp.png",
          description: "ผ้าถักยืดหยุ่นดี เหมาะสำหรับเสื้อยืดและเสื้อผ้าลำลอง",
          products: [
            "OE Yarn เบอร์ 7", "OE Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 20", "Ring Combed Yarn เบอร์ 30", "Ring Combed Yarn เบอร์ 40", 
          ]
        }
      ]}
    />

    <CategorySection
      id="clothing"
      title="เสื้อผ้าสำเร็จรูป (Clothing)"
      items={[
        {
          name: "Basic T-Shirt",
          price: 350,
          image: "/temp.png",
          description: "เสื้อยืดดีไซน์เรียบง่าย ใส่สบาย เหมาะกับทุกโอกาส",
          products: [
            "OE Yarn เบอร์ 7", "OE Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 20", "Ring Combed Yarn เบอร์ 30", "Ring Combed Yarn เบอร์ 40", 
          ]
        },
        {
          name: "Eco Hoodie",
          price: 890,
          image: "/temp.png",
          description: "ฮู้ดดี้จากผ้ารีไซเคิล ให้ความอบอุ่น พร้อมรักษ์โลก",
          products: [
            "OE Yarn เบอร์ 7", "OE Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 10", "Ring Card Yarn เบอร์ 20", "Ring Combed Yarn เบอร์ 30", "Ring Combed Yarn เบอร์ 40", 
          ]
        }
      ]}
    />
  </>
  )
}