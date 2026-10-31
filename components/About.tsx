"use client"

import { useTranslations } from "next-intl"

const icons = [
  "M12 3v13.5m0 0a3.375 3.375 0 1 0 3.375-3.375H12m0 3.375a3.375 3.375 0 1 1-3.375-3.375H12M3 12c0-4.97 4.03-9 9-9s9 4.03 9 9a9 9 0 0 1-9 9c-4.97 0-9-4.03-9-9Z",
  "M3 4h18M3 20h18M6 4v16M18 4v16M9 7h6M9 11h6M9 15h6",
  "M3.75 21h16.5M4.5 3h15M5.25 21V6a2.25 2.25 0 0 1 2.25-2.25h9a2.25 2.25 0 0 1 2.25 2.25v15M9 7.5h1.5M9 10.5h1.5M9 13.5h1.5M13.5 7.5H15M13.5 10.5H15M13.5 13.5H15",
  "M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9",
]

const showcase = [
  { src: "/products/cotton_yarn.svg", tint: "bg-sage" },
  { src: "/products/woven_fabric.svg", tint: "bg-lavender" },
  { src: "/products/tshirt.svg", tint: "bg-butter" },
  { src: "/products/polyester_yarn.svg", tint: "bg-blush" },
]

const features = [
  { key: "feature1", tint: "bg-sage" },
  { key: "feature2", tint: "bg-lavender" },
  { key: "feature3", tint: "bg-butter" },
  { key: "feature4", tint: "bg-blush" },
] as const

export default function About() {
  const t = useTranslations("About")

  return (
    <section className="px-3 pt-24 sm:px-4 sm:pt-28">
      <div className="mx-auto grid max-w-6xl gap-3 lg:grid-cols-12">
        <div className="tile-in flex flex-col justify-end rounded-[2rem] bg-surface p-7 sm:p-10 lg:col-span-7 lg:min-h-[30rem] lg:p-12">
          <p className="inline-flex w-max items-center gap-2 rounded-full bg-mint px-3 py-1 text-[13px] font-medium text-sage-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-loom" />
            {t("subTitle")}
          </p>

          <h1 className="mt-6 font-display text-5xl font-medium leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            {t("mainTitle")}
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-soft">
            {t("description")}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:col-span-5">
          {showcase.map((item, i) => (
            <div
              key={item.src}
              className={`tile-in group flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[2rem] ${item.tint} lg:aspect-auto`}
              style={{ animationDelay: `${80 + i * 70}ms` }}
            >
              <img
                src={item.src}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.06] group-hover:-rotate-2 sm:p-5"
              />
            </div>
          ))}
        </div>

        {features.map((f, i) => (
          <div
            key={f.key}
            className={`tile-in group rounded-[2rem] ${f.tint} p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7 lg:col-span-3`}
            style={{ animationDelay: `${360 + i * 70}ms` }}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface/80 text-ink transition-transform duration-300 group-hover:rotate-[-8deg]">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.6" stroke="currentColor" className="h-5 w-5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d={icons[i]} />
              </svg>
            </div>
            <h3 className="mt-8 text-base font-semibold leading-snug text-ink">
              {t(`${f.key}.title`)}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {t(`${f.key}.desc`)}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
