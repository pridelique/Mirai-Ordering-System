"use client"
import { useCart } from "@/app/context/CartContext"
import { useSession } from "next-auth/react"
import { useState, useEffect, ChangeEvent } from "react"
import { QRCodeSVG } from "qrcode.react" 
import { generatePromptPayPayload } from "@/app/lib/promptpay" 
import { useRouter } from "next/navigation"
import { supabase } from "@/app/lib/supabase" 
import { useTranslations } from "next-intl"
import { fieldClass, labelClass, primaryButtonClass, errorBoxClass, successBoxClass, panelClass, overlayClass, tints } from "@/components/ui"

export default function CartPage() {
  const { data: session } = useSession()
  const { cart, removeFromCart, fetchCart, checkout } = useCart()
  const [isSending, setIsSending] = useState(false)
  
  const [showQRModal, setShowQRModal] = useState(false)
  const [qrValue, setQrValue] = useState("")
  
  const [slipFile, setSlipFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const [addressOption, setAddressOption] = useState<"profile" | "custom">("profile")
  
  const [customName, setCustomName] = useState("")
  const [customPhone, setCustomPhone] = useState("")
  const [customAddress, setCustomAddress] = useState("")

  const router = useRouter()
  const t = useTranslations("Cart")
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  useEffect(() => {
    if (session?.user?.email) {
      fetchCart()
    }
  }, [session])

  const handleOpenPayment = () => {
    if (cart.length === 0) return alert(t("alerts.emptyCart"))
    
    if (addressOption === "custom") {
      if (!customName.trim() || !customPhone.trim() || !customAddress.trim()) {
        return alert(t("alerts.emptyCustomFields"))
      }
    }
    
    const payload = generatePromptPayPayload(subtotal)
    
    setQrValue(payload)
    setSlipFile(null)
    setPreviewUrl(null)
    setError("")
    setSuccess("")
    setShowQRModal(true)
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setSlipFile(file)
      setPreviewUrl(URL.createObjectURL(file)) 
      setError("") 
    }
  }

  const handleConfirmPayment = async () => {
    if (!slipFile) return setError(t("errors.noSlip"))
    if (!session?.user?.email) return

    setIsSending(true)
    setError("")
    setSuccess("")
    try {
      let finalName = ""
      let finalPhone = ""
      let finalAddress = ""

      if (addressOption === "profile") {
        const { data: userData, error: userError } = await supabase
          .from("users")
          .select("name, phone, address")
          .eq("email", session.user.email)
          .single()

        if (userError || !userData?.address || !userData?.name || !userData?.phone) {
          throw new Error(t("errors.incompleteProfile"))
        }
        finalName = userData.name
        finalPhone = userData.phone
        finalAddress = userData.address
      } else {
        finalName = customName
        finalPhone = customPhone
        finalAddress = customAddress
      }

      const fileExt = slipFile.name.split('.').pop()
      const fileName = `${session.user.email}_${Date.now()}.${fileExt}`

      const { error: uploadError } = await supabase.storage
        .from('slips')
        .upload(fileName, slipFile)

      if (uploadError) throw uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('slips')
        .getPublicUrl(fileName)

      const { error: updateError } = await supabase
        .from("cart")
        .update({ 
          status: "completed",
          slip_url: publicUrl,
          name: finalName,
          phone: finalPhone,
          shipping_address: finalAddress 
        })
        .eq("user_email", session.user.email)
        .eq("status", "pending")

      if (updateError) throw updateError

      setSuccess(t("successMessage"))
      await checkout() 
      
      setTimeout(() => {
        setShowQRModal(false)
        router.push("/") 
      }, 2000)

    } catch (err: any) {
      console.error("Upload Error Detail:", err)
      setError(err.message || t("errors.default"))
    } finally {
      setIsSending(false)
    }
  }

  const optionClass = "flex cursor-pointer items-center gap-3 rounded-2xl bg-surface/60 px-4 py-3 text-sm text-ink ring-1 ring-transparent transition-colors hover:bg-surface has-[:checked]:bg-surface has-[:checked]:ring-ink"

  return (
    <div className="min-h-screen px-3 pb-16 pt-20 sm:px-4 sm:pt-24">
      <div className="mx-auto max-w-6xl">
        <header className="tile-in rounded-[2rem] bg-blush p-7 sm:p-10">
          <p className="inline-flex rounded-full bg-surface/70 px-3 py-1 text-[13px] font-medium text-blush-ink">Mirai Textile</p>
          <h1 className="mt-5 font-display text-4xl font-medium tracking-tight text-ink sm:text-6xl">{t("title")}</h1>
          {session?.user?.email && (
            <p className="mt-3 text-sm text-ink-soft">{t("orderingAs")} <span className="font-medium text-ink">{session.user.email}</span></p>
          )}
        </header>

        <div className="mt-3 grid items-start gap-3 lg:grid-cols-[1fr_380px]">
          <section className={`${panelClass} p-2`}>
            {cart.length === 0 ? (
              <div className="px-6 py-20 text-center">
                <p className="text-sm text-ink-soft">{t("emptyCartMessage")}</p>
              </div>
            ) : (
              <ul className="space-y-2">
                {cart.map((item, index) => (
                  <li key={index} className="flex gap-4 rounded-2xl p-3 transition-colors hover:bg-paper sm:gap-5">
                    <div className={`h-20 w-20 shrink-0 overflow-hidden rounded-2xl sm:h-24 sm:w-24 ${tints[index % tints.length]}`}>
                      <img src={item.image} alt={item.name} className="h-full w-full object-contain p-1" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-[15px] font-semibold text-ink">{item.name}</h3>
                        <p className="shrink-0 text-[15px] font-semibold tabular-nums text-ink">฿{item.price * item.quantity}</p>
                      </div>
                      <div className="mt-auto flex items-end justify-between pt-3">
                        <p className="text-sm text-ink-soft">{t("qty")} <span className="tabular-nums text-ink">{item.quantity}</span></p>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="cursor-pointer text-[13px] font-medium text-rose-ink underline decoration-rose-line underline-offset-4 transition-colors hover:decoration-rose-ink"
                        >
                          {t("removeBtn")}
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <aside className="rounded-[2rem] bg-butter p-6 sm:p-7 lg:sticky lg:top-24">
            <h3 className="text-base font-semibold text-ink">{t("shipping.title")}</h3>
            
            <div className="mt-4 space-y-2">
              <label className={optionClass}>
                <input 
                  type="radio" 
                  name="addressOption" 
                  value="profile"
                  checked={addressOption === "profile"}
                  onChange={() => setAddressOption("profile")}
                  className="h-4 w-4 accent-ink"
                />
                <span>{t("shipping.profileAddress")}</span>
              </label>

              <label className={optionClass}>
                <input 
                  type="radio" 
                  name="addressOption" 
                  value="custom"
                  checked={addressOption === "custom"}
                  onChange={() => setAddressOption("custom")}
                  className="h-4 w-4 accent-ink"
                />
                <span>{t("shipping.customAddress")}</span>
              </label>
            </div>

            {addressOption === "custom" && (
              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="ship-name" className={labelClass}>{t("shipping.customName")}</label>
                  <input
                    id="ship-name"
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder={t("shipping.placeholderName")}
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="ship-phone" className={labelClass}>{t("shipping.customPhone")}</label>
                  <input
                    id="ship-phone"
                    type="tel"
                    value={customPhone}
                    onChange={(e) => setCustomPhone(e.target.value)}
                    placeholder={t("shipping.placeholderPhone")}
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="ship-address" className={labelClass}>{t("shipping.customAddressField")}</label>
                  <textarea
                    id="ship-address"
                    rows={3}
                    value={customAddress}
                    onChange={(e) => setCustomAddress(e.target.value)}
                    placeholder={t("shipping.placeholderAddress")}
                    className={`${fieldClass} resize-none`}
                  />
                </div>
              </div>
            )}

            <div className="mt-6 flex items-baseline justify-between border-t border-ink/10 pt-5">
              <p className="text-sm text-ink-soft">{t("subtotal")}</p>
              <p className="font-display text-3xl font-medium tabular-nums text-ink">฿{subtotal.toLocaleString()}</p>
            </div>

            <button 
              onClick={handleOpenPayment}
              disabled={cart.length === 0}
              className={`${primaryButtonClass} mt-5`}
            >
              {t("checkoutBtn")}
            </button>
          </aside>
        </div>
      </div>

      {showQRModal && (
        <div className={overlayClass}>
          <div role="dialog" aria-modal="true" className="max-h-[92vh] w-full max-w-sm overflow-y-auto rounded-[2rem] bg-surface p-3 pb-6 text-ink shadow-[0_24px_60px_-24px_rgba(31,42,39,0.5)]">
            <div className="-mx-3 -mt-3 rounded-3xl bg-sky px-5 pb-6 pt-7 text-center">
              <h2 className="font-display text-3xl font-medium tracking-tight">{t("modal.title")}</h2>
              <p className="mt-1 text-sm text-ink-soft">{t("modal.subtitle")}</p>
            </div>

            <div className="mt-5 px-4">
              {error && (
                <div className={`${errorBoxClass} mb-4`}>
                  ⚠️ {error}
                </div>
              )}

              {success && (
                <div className={`${successBoxClass} mb-4`}>
                  ✅ {success}
                </div>
              )}

              <div className="mx-auto mb-6 w-full max-w-[232px] rounded-3xl border border-rule bg-white p-4">
                <div className="mx-auto flex h-[200px] w-[200px] items-center justify-center">
                  {qrValue && (
                    <QRCodeSVG 
                      value={qrValue} 
                      size={200} 
                      level="H" 
                      marginSize={0} 
                    />
                  )}
                </div>
                <div className="mt-3 border-t border-rule pt-3 text-center">
                  <span className="font-display text-2xl font-medium tabular-nums text-ink">฿{subtotal.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label htmlFor="slip-file" className={labelClass}>{t("modal.slipLabel")}</label>
                  <input
                    id="slip-file"
                    type="file"
                    accept="image/*"
                    required
                    onChange={handleFileChange}
                    disabled={isSending}
                    className="w-full cursor-pointer rounded-2xl border border-dashed border-ink/20 bg-paper p-2 text-sm text-ink-soft file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-ink file:px-3.5 file:py-1.5 file:text-[13px] file:font-semibold file:text-white hover:file:bg-loom disabled:opacity-50"
                  />
                </div>

                {previewUrl && (
                  <div className="flex max-h-32 justify-center overflow-hidden rounded-2xl bg-paper p-2">
                    <img src={previewUrl} alt="Slip Preview" className="h-full rounded object-contain" />
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleConfirmPayment}
                disabled={isSending || !slipFile}
                className={`${primaryButtonClass} mt-6`}
              >
                {isSending ? t("modal.loadingBtn") : t("modal.confirmBtn")}
              </button>

              <div className="pt-4 text-center">
                <button 
                  type="button"
                  onClick={() => setShowQRModal(false)}
                  disabled={isSending}
                  className="cursor-pointer text-[13px] text-ink-faint transition-colors hover:text-ink"
                >
                  ← {t("modal.cancelBtn")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
