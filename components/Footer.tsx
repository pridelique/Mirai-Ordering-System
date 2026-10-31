import Image from "next/image"
import Link from "next/link"

export default function Footer() {
  const heading = "text-[13px] font-semibold text-white"
  const sub = "block text-[13px] text-white/60 transition-colors hover:text-white"

  return (
    <footer id="footer" className="scroll-mt-20 px-3 pb-3 pt-3 sm:px-4 sm:pb-4">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-ink text-white">
      <div className="grid gap-12 px-7 py-12 sm:px-10 sm:py-14 md:grid-cols-[1.3fr_2fr]">
        <div>
          <div className="flex items-end gap-3">
            <Image
              src="/logo.png"
              alt="logo"
              width={36}
              height={33}
              className="invert opacity-90"
            />
            <p className="text-[13px] leading-none text-white/70">
              Mirai Co., Ltd. (บริษัท มิไร จำกัด)
            </p>
          </div>

          <p className={`${heading} mt-8`}>Factory</p>
          <address className="mt-2 text-[13px] not-italic leading-relaxed text-white/60">
            <span className="block">1571 Arun Amarin Road, Bang Yi Khan,</span>
            <span className="block">Bang Phlat, Bangkok 10700, Thailand</span>
          </address>

          <p className="mt-4 inline-block rounded-full bg-white/10 px-3 py-1.5 text-[13px] text-white/80">
            Email: permkiat_e@hotmail.com
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
          <div className="space-y-2.5">
            <Link href="#about" className={`${heading} block transition-colors hover:text-butter`}>
              About Us
            </Link>
            <Link href="#product" className={`${heading} block transition-colors hover:text-butter`}>
              Order and Search
            </Link>
            <Link href="#" className={`${heading} block transition-colors hover:text-butter`}>
              Our Contact
            </Link>
          </div>

          <div className="space-y-2.5">
            <p className={heading}>Products</p>
            <Link href="#yarn" className={sub}>
              - เส้นด้าย (Yarn)
            </Link>
            <Link href="#fabric" className={sub}>
              - ผ้าทอ / ผ้าถัก (Fabric)
            </Link>
            <Link href="#clothing" className={sub}>
              - เสื้อผ้าสำเร็จรูป (Clothing)
            </Link>
          </div>

          <div className="space-y-2.5">
            <p className={heading}>Support</p>
            <Link href="#" className={sub}>
              - Frequently Asked Questions (FAQ)
            </Link>
            <Link href="#" className={sub}>
              - Contact Admin (Help)
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="px-7 py-5 text-xs text-white/45 sm:px-10">
          © {new Date().getFullYear()} Mirai Textile. All rights reserved.
        </p>
      </div>
      </div>
    </footer>
  )
}
