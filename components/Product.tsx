"use client"
import SearchBar from "@/components/SearchBar"
import CategorySection from "@/components/CategorySection"

export default function Product() {
  return (
  <>
    <div id="product" className="bg-gray-900 mt-10">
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
      title="เส้นด้าย (Yarn)"
      items={[
        {
          name: "Cotton Yarn",
          price: 120,
          image: "/yarn1.jpg",
          description: "เส้นด้ายฝ้ายธรรมชาติ นุ่ม ระบายอากาศดี เหมาะสำหรับงานถักและทอ"
        },
        {
          name: "Polyester Yarn",
          price: 90,
          image: "/yarn2.jpg",
          description: "ทนทาน ยืดหยุ่นสูง ดูแลรักษาง่าย เหมาะกับงานอุตสาหกรรม"
        },
        {
          name: "Recycled Yarn",
          price: 110,
          image: "/yarn3.jpg",
          description: "ผลิตจากวัสดุรีไซเคิล เป็นมิตรต่อสิ่งแวดล้อม ลดการใช้ทรัพยากรใหม่"
        },
        {
          name: "Cotton Yarn",
          price: 120,
          image: "/yarn1.jpg",
          description: "เส้นด้ายฝ้ายธรรมชาติ นุ่ม ระบายอากาศดี เหมาะสำหรับงานถักและทอ"
        },
        {
          name: "Polyester Yarn",
          price: 90,
          image: "/yarn2.jpg",
          description: "ทนทาน ยืดหยุ่นสูง ดูแลรักษาง่าย เหมาะกับงานอุตสาหกรรม"
        },
        {
          name: "Recycled Yarn",
          price: 110,
          image: "/yarn3.jpg",
          description: "ผลิตจากวัสดุรีไซเคิล เป็นมิตรต่อสิ่งแวดล้อม ลดการใช้ทรัพยากรใหม่"
        }
      ]}
    />

    <CategorySection
      id="fabric"
      title="ผ้าทอ / ผ้าถัก (Fabric)"
      items={[
        {
          name: "Cotton Fabric",
          price: 250,
          image: "/fabric1.jpg",
          description: "ผ้าฝ้ายคุณภาพสูง สัมผัสนุ่ม ใส่สบาย เหมาะสำหรับเสื้อผ้าและงานแฟชั่น"
        },
        {
          name: "Knitted Fabric",
          price: 220,
          image: "/fabric2.jpg",
          description: "ผ้าถักยืดหยุ่นดี เหมาะสำหรับเสื้อยืดและเสื้อผ้าลำลอง"
        },
        {
          name: "Eco Fabric",
          price: 300,
          image: "/fabric3.jpg",
          description: "ผ้าผลิตจากเส้นใยรีไซเคิล เน้นความยั่งยืนและลดผลกระทบต่อสิ่งแวดล้อม"
        },
        {
          name: "Cotton Fabric",
          price: 250,
          image: "/fabric1.jpg",
          description: "ผ้าฝ้ายคุณภาพสูง สัมผัสนุ่ม ใส่สบาย เหมาะสำหรับเสื้อผ้าและงานแฟชั่น"
        },
        {
          name: "Knitted Fabric",
          price: 220,
          image: "/fabric2.jpg",
          description: "ผ้าถักยืดหยุ่นดี เหมาะสำหรับเสื้อยืดและเสื้อผ้าลำลอง"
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
          image: "/cloth11.png",
          description: "เสื้อยืดดีไซน์เรียบง่าย ใส่สบาย เหมาะกับทุกโอกาส"
        },
        {
          name: "Eco Hoodie",
          price: 890,
          image: "temp1.png",
          description: "ฮู้ดดี้จากผ้ารีไซเคิล ให้ความอบอุ่น พร้อมรักษ์โลก"
        },
        {
          name: "Casual Shirt",
          price: 590,
          image: "/cloth3.jpg",
          description: "เสื้อเชิ้ตลำลอง ดีไซน์ทันสมัย ใส่ได้ทั้งวันทำงานและวันพักผ่อน"
        },
        {
          name: "Basic T-Shirt",
          price: 350,
          image: "/cloth1.jpg",
          description: "เสื้อยืดดีไซน์เรียบง่าย ใส่สบาย เหมาะกับทุกโอกาส"
        },
        {
          name: "Eco Hoodie",
          price: 890,
          image: "/cloth2.jpg",
          description: "ฮู้ดดี้จากผ้ารีไซเคิล ให้ความอบอุ่น พร้อมรักษ์โลก"
        },
        {
          name: "Casual Shirt",
          price: 590,
          image: "/cloth3.jpg",
          description: "เสื้อเชิ้ตลำลอง ดีไซน์ทันสมัย ใส่ได้ทั้งวันทำงานและวันพักผ่อน"
        }
      ]}
    />
  </>
  )
}