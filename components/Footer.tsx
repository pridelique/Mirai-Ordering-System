import Image from "next/image"
import Link from "next/link"

export default function Footer() {
  const heading = "text-[13px] font-semibold text-ink"
  const sub = "block text-[13px] text-ink-soft transition-colors hover:text-ink"

  return (
    <footer id="footer" className="scroll-mt-20 px-3 pb-3 pt-3 sm:px-4 sm:pb-4">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-blush text-ink">
      <div className="flex flex-col gap-12 px-7 py-12 sm:px-15 sm:py-14 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-end gap-3">
            <Image
              src="/logo.png"
              alt="logo"
              width={36}
              height={33}
              className="opacity-90"
            />
            <p className="text-[13px] leading-none text-ink-soft">
              Mirai Co., Ltd. (บริษัท มิไร จำกัด)
            </p>
          </div>

          <p className={`${heading} mt-8`}>Factory</p>
          <address className="mt-2 text-[13px] not-italic leading-relaxed text-ink-soft">
            <span className="block">1571 Arun Amarin Road, Bang Yi Khan,</span>
            <span className="block">Bang Phlat, Bangkok 10700, Thailand</span>
          </address>

          <p className="mt-4 inline-block rounded-full bg-surface/70 px-3 py-1.5 text-[13px] text-ink">
            Email: permkiat_e@hotmail.com
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-16 sm:gap-x-24">
          <div className="space-y-2.5">
            <Link href="#about" className={`${heading} block transition-colors hover:text-blush-ink`}>
              About Us
            </Link>
            <Link href="#product" className={`${heading} block transition-colors hover:text-blush-ink`}>
              Order and Search
            </Link>
            <Link href="#" className={`${heading} block transition-colors hover:text-blush-ink`}>
              Our Contact
            </Link>
          </div>

          <div className="space-y-2.5">
            <p className={heading}>Support</p>
            <Link href="#faq" className={sub}>
              - FAQ
            </Link>
            <Link href="#" className={sub}>
              - Contact Admin
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-ink/10">
        <p className="px-7 py-5 text-xs text-ink-faint sm:px-15">
          © {new Date().getFullYear()} Mirai Textile. All rights reserved.
        </p>
      </div>
      </div>
    </footer>
  )
}