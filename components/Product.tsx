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
          description: "ด้ายฝ้ายธรรมชาติ",
          products: [
            ["OE Yarn เบอร์ 7",0], 
            ["OE Yarn เบอร์ 10",0], 
            ["Ring Card Yarn เบอร์ 10",0], 
            ["Ring Card Yarn เบอร์ 20",0], 
            ["Ring Combed Yarn เบอร์ 30",0], 
            ["Ring Combed Yarn เบอร์ 40",0] 
          ]
        },
        {
          name: "Polyester Yarn",
          price: 0,
          image: "/temp.png",
          description: "ด้ายโพลีเอสเตอร์",
          products: [
            ["NE เบอร์ 20/1",0], 
            ["NE เบอร์ 30/1",0], 
            ["NE เบอร์ 40/1",0]
          ]
        },
        {
          name: "Poly DIY Yarn",
          price: 0,
          image: "/temp.png",
          description: "ด้ายโพลี DIY",
          products: [
            ["DIY 50/72",0], 
            ["DIY 75/72",0], 
            ["DIY 150/144",0],
            ["DIY  Doped Dyed 75/72",0], 
            ["DDIY  Doped Dyed 150/48",0]
          ]
        },
        {
          name: "Recycled Yarn (RPET)",
          price: 0,
          image: "/temp.png",
          description: "ด้ายรีไซเคิล ผลิตจากขวดน้ำ PET Bottle",
          products: [
            ["DIY 50/72",0], 
            ["DIY 75/72",0], 
            ["DIY 75/72/2",0]
          ]
        },
        {
          name: "Functional Yarn",
          price: 0,
          image: "/temp.png",
          description: "ด้ายพิเศษ",
          products: [
            ["Functional Yarn",0]
          ]
        }
      ]}
    />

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
            ["Woven Fabric",0]
          ]
        },
        {
          name: "Knitted Fabric",
          price: 0,
          image: "/temp.png",
          description: "ผ้าถัก",
          products: [
            ["ผ้าเรียบ Poky Single Jersy",0],
            ["ผ้าจูติ PIQUE",0],
            ["ผ้าอินเตอร์ล็อค Interlock",0],
            ["ผ้า Drytech (Cotton Poly)",0]
          ]
        }
      ]}
    />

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
            ["แบบ Cotton",0],
            ["แบบ Poly",0]
          ]
        },
        {
          name: "Drytech",
          price: 890,
          image: "/temp.png",
          description: "เสื้อโปโล",
          products: [
            ["Drytech เสื้อโปโล",0]
          ]
        },
        {
          name: "Recycled Clothing",
          price: 890,
          image: "/temp.png",
          description: "เสื้อโปโลและเสื้อคอกลม",
          products: [
            ["เสื้อโปโล",0],
            ["เสื้อคอกลม",0]
          ]
        },
        {
          name: "Shirting Uniform",
          price: 890,
          image: "/temp.png",
          description: "เสื้อเชิ้ต",
          products: [
            ["เสื้อเชิ้ต",0]
          ]
        },
        {
          name: "Custom Clothing",
          price: 890,
          image: "/temp.png",
          description: "เสื้อพิมพ์ลาย",
        }
      ]}
    />
  </>
  )
}