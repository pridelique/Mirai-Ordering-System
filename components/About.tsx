export default function About() {
  return (
    <div className="bg-gray-900 py-5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold text-indigo-400">
            Mirai Textile
          </h2>

          <p className="mt-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Weaving a Greener Future
          </p>

          <p className="mt-6 text-lg text-gray-300">
            ผลิตและจัดจำหน่ายผลิตภัณฑ์ถักทอโดยเน้นความยั่งยืน คุณภาพ และความน่าเชื่อถือในทุกกระบวนการ
          </p>
        </div>

        {/* FEATURES */}
        <div className="mx-auto mt-16 max-w-4xl grid grid-cols-1 gap-10 sm:grid-cols-2">

          {/* ITEM */}
          <div className="relative pl-14">
            <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500 text-white">
              🌱
            </div>
            <h3 className="text-base font-semibold text-white">
              Eco-Friendly Materials
            </h3>
            <p className="mt-2 text-gray-400">
              ผ้ารีไซเคิล เป็นมิตรต่อสิ่งแวดล้อมในทุกกระบวนการ
            </p>
          </div>

          <div className="relative pl-14">
            <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500 text-white">
              🧵
            </div>
            <h3 className="text-base font-semibold text-white">
              Premium Quality Fabric
            </h3>
            <p className="mt-2 text-gray-400">
              คัดสรรเส้นใยคุณภาพ เพื่อผ้าที่ดีที่สุดในทุกการใช้งาน
            </p>
          </div>

          <div className="relative pl-14">
            <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500 text-white">
              🏭
            </div>
            <h3 className="text-base font-semibold text-white">
              Reliable Production
            </h3>
            <p className="mt-2 text-gray-400">
              ผลิตด้วยมาตรฐานที่เชื่อถือได้ ทุกขั้นตอนใส่ใจรายละเอียด
            </p>
          </div>

          <div className="relative pl-14">
            <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500 text-white">
              📦
            </div>
            <h3 className="text-base font-semibold text-white">
              Versatile Products
            </h3>
            <p className="mt-2 text-gray-400">
              ครบทั้งเส้นด้าย ผ้า และเสื้อผ้าสำเร็จรูปในที่เดียว
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}