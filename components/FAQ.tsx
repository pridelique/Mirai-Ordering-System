"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"

type FaqItem = {
  q: string
  a: string
}

export default function FAQ() {
  const t = useTranslations("FAQ")
  const items = t.raw("items") as FaqItem[]
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="scroll-mt-20 px-3 pt-3 sm:px-4">
      <div className="mx-auto grid max-w-6xl gap-8 rounded-[2rem] bg-sage p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:p-10">
        <div className="px-1 lg:sticky lg:top-24 lg:self-start">
          <h3 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            {t("title")}
          </h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">
            {t("subtitle")}
          </p>
        </div>

        <div className="space-y-2.5">
          {items.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div key={i} className="rounded-3xl bg-surface">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-button-${i}`}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-3xl px-5 py-4 text-left sm:px-6"
                >
                  <span className="text-[15px] font-semibold text-ink">{item.q}</span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-[transform,background-color] duration-300 ${isOpen ? "rotate-45 bg-ink text-white" : "bg-paper text-ink"}`}
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-4 w-4">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="whitespace-pre-line px-5 pb-5 text-sm leading-relaxed text-ink-soft sm:px-6">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
