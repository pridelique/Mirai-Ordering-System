"use client"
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
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v13.5m0 0a3.375 3.375 0 1 0 3.375-3.375H12m0 3.375a3.375 3.375 0 1 1-3.375-3.375H12M3 12c0-4.97 4.03-9 9-9s9 4.03 9 9a9 9 0 0 1-9 9c-4.97 0-9-4.03-9-9Z" />
                </svg>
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
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M3 20h18M6 4v16M18 4v16M9 7h6M9 11h6M9 15h6" />
                </svg>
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
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 21V6a2.25 2.25 0 0 1 2.25-2.25h9a2.25 2.25 0 0 1 2.25 2.25v15M9 7.5h1.5M9 10.5h1.5M9 13.5h1.5M13.5 7.5H15M13.5 10.5H15M13.5 13.5H15" />
                </svg>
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
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
                </svg>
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