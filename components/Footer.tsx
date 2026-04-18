import Image from "next/image"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-gray-800 border-t border-gray-600 mt-20">
      <div className="mx-auto max-w-7xl px-8 lg:px-16 py-10 flex flex-col md:flex-row md:items-start md:justify-between gap-10">

        {/* 🔹 LEFT */}
        <div className=" space-y-0">
          <div className="flex items-end gap-3">
            <Image
              src="/logo.png"
              alt="logo"
              width={40}
              height={30}
              className="invert"
            />

            <p className="text-gray-400 text-xs leading-none">
              Mirai Textile Co., Ltd.
            </p>
          </div>
          <p className="text-white font-semibold text-xs mt-4">Factory 1</p>
          <p className="block text-gray-400 text-[10px] mt-2 tracking-tight">
            246 Moo 2 Khaosan Rd, Khet Dusit,
          </p>
          <p className="block text-gray-400 text-[10px] tracking-tight">
            Phra Nakorn District, Bangkok 10200
          </p>

          <p className="text-gray-500 text-[10px] mt-3">
            Email: contact@mirai-textile.com
          </p>
        </div>

        {/* 🔹 RIGHT (nav 3 columns) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 text-xs">

          {/* Column 1 */}
          <div className="space-y-2">
            <p className="text-white font-semibold">Company</p>
            <Link href="#about" className="block text-gray-400 hover:text-white">
              About
            </Link>
            <Link href="#product" className="block text-gray-400 hover:text-white">
              Products
            </Link>
            <Link href="#" className="block text-gray-400 hover:text-white">
              Contact
            </Link>
          </div>

          {/* Column 2 */}
          <div className="space-y-2">
            <p className="text-white font-semibold">Products</p>
            <Link href="#yarn" className="block text-gray-400 hover:text-white">
              Yarn
            </Link>
            <Link href="#fabric" className="block text-gray-400 hover:text-white">
              Fabric
            </Link>
            <Link href="#clothing" className="block text-gray-400 hover:text-white">
              Clothing
            </Link>
          </div>

          {/* Column 3 */}
          <div className="space-y-2">
            <p className="text-white font-semibold">Support</p>
            <Link href="#" className="block text-gray-400 hover:text-white">
              FAQ
            </Link>
            <Link href="#" className="block text-gray-400 hover:text-white">
              Shipping
            </Link>
            <Link href="#" className="block text-gray-400 hover:text-white">
              Help
            </Link>
          </div>

        </div>
      </div>

      {/* bottom line */}
      <div className="border-t border-gray-600 py-4 text-center text-[10px] text-gray-500">
        © {new Date().getFullYear()} Mirai Textile. All rights reserved.
      </div>
    </footer>
  )
}