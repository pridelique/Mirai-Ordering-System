export default function About() {
  return (
  <>
    <div className="bg-gray-800 w-full pt-24 pb-12 border-b border-gray-600">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-xs sm:text-sm text-left sm:text-center font-semibold text-indigo-400">
            Mirai Textile
          </h2>

          <p className="mt-2 text-2xl sm:text-3xl text-left sm:text-center font-semibold tracking-tight text-white">
            Weaving a Greener Future
          </p>

          <p className="mt-3 text-xs sm:text-sm text-left sm:text-center text-gray-300 tracking-tight">
            We create and deliver textile products with a strong commitment to sustainability, quality, and reliability throughout every process.
          </p>
        </div>

        {/* FEATURES */}
        <div className="mx-auto mt-10 max-w-2xl grid grid-cols-1 gap-10 sm:grid-cols-2">

          {/* ITEM */}
          <div className="relative pl-14">
            <div className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-lg bg-gray-700 text-white">
              🌱
            </div>
            <h3 className="text-xs font-semibold text-white">
              Eco-Friendly Materials
            </h3>
            <p className="mt-2 text-gray-400 tracking-tight text-[10px]">
              ผลิตจากผ้ารีไซเคิลและวัสดุที่เป็นมิตรต่อสิ่งแวดล้อม โดยคำนึงถึงความยั่งยืนในทุกขั้นตอนของการผลิต
            </p>
          </div>

          <div className="relative pl-14">
            <div className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-lg bg-gray-700 text-white">
              🧵
            </div>
            <h3 className="text-xs font-semibold text-white">
              Premium Quality Fabric
            </h3>
            <p className="mt-2 text-gray-400 tracking-tight text-[10px]">
              คัดสรรเส้นใยคุณภาพสูง เพื่อให้ได้ผ้าที่มีความทนทาน สัมผัสดี และตอบโจทย์การใช้งานในทุกระดับ
            </p>
          </div>

          <div className="relative pl-14">
            <div className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-lg bg-gray-700 text-white">
              🏭
            </div>
            <h3 className="text-xs font-semibold text-white">
              Reliable Production
            </h3>
            <p className="mt-2 text-gray-400 tracking-tight text-[10px]">
              ดำเนินการผลิตด้วยมาตรฐานที่เชื่อถือได้ ควบคุมคุณภาพในทุกกระบวนการอย่างใส่ใจและสม่ำเสมอ
            </p>
          </div>

          <div className="relative pl-14">
            <div className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-lg bg-gray-700 text-white">
              📦
            </div>
            <h3 className="text-xs font-semibold text-white">
              Versatile Products
            </h3>
            <p className="mt-2 text-gray-400 tracking-tight text-[10px]">
              ครอบคลุมตั้งแต่เส้นด้าย ผืนผ้า ไปจนถึงเสื้อผ้าสำเร็จรูป รองรับทุกความต้องการด้านสิ่งทอในที่เดียว
            </p>
          </div>

        </div>
      </div>
    </div>
  </>
  )
}