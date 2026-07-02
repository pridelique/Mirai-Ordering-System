"use client"
import { useCart } from "@/app/context/CartContext"
import { useSession } from "next-auth/react"
import { useState, useEffect, ChangeEvent } from "react"
import { QRCodeSVG } from "qrcode.react" 
import { generatePromptPayPayload } from "@/app/lib/promptpay" 
import { useRouter } from "next/navigation"
import { supabase } from "@/app/lib/supabase" 
import { useTranslations } from "next-intl"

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

  return (
    <div className="min-h-screen bg-gray-800 text-white pt-24 pb-12">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="text-left sm:text-center pb-6">
          <h2 className="text-xs sm:text-sm font-semibold text-indigo-400">Mirai Textile</h2>
          <p className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">{t("title")}</p>
          {session?.user?.email && (
            <p className="mt-1 text-xs text-indigo-300">{t("orderingAs")} <span className="underline">{session.user.email}</span></p>
          )}
        </div>

        <div className="mt-0 rounded-2xl bg-gray-900 p-6 shadow-lg border border-gray-600">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-sm text-gray-400">{t("emptyCartMessage")}</p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-700">
              {cart.map((item, index) => (
                <li key={index} className="flex py-6">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border border-gray-700">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="ml-4 flex flex-1 flex-col">
                    <div className="flex justify-between text-xs font-semibold text-white">
                      <h3>{item.name}</h3>
                      <p className="text-indigo-400">฿{item.price * item.quantity}</p>
                    </div>
                    <div className="flex flex-1 items-end justify-between">
                      <p className="text-[10px] text-gray-400">{t("qty")} {item.quantity}</p>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-[10px] font-bold text-red-400 hover:text-red-300 transition"
                      >
                        {t("removeBtn")}
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6 rounded-2xl bg-gray-900 p-6 shadow-lg border border-gray-600">
          <h3 className="text-sm font-semibold text-white mb-4">{t("shipping.title")}</h3>
          
          <div className="space-y-1 mb-4">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input 
                type="radio" 
                name="addressOption" 
                value="profile"
                checked={addressOption === "profile"}
                onChange={() => setAddressOption("profile")}
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-600 bg-gray-700"
              />
              <span className="text-xs text-gray-200">{t("shipping.profileAddress")}</span>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input 
                type="radio" 
                name="addressOption" 
                value="custom"
                checked={addressOption === "custom"}
                onChange={() => setAddressOption("custom")}
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-600 bg-gray-700"
              />
              <span className="text-xs text-gray-200">{t("shipping.customAddress")}</span>
            </label>
          </div>

          {addressOption === "custom" && (
            <div className="mt-4 space-y-3 border-t border-gray-700 pt-4">
              <div>
                <label className="text-[11px] text-gray-400 block mb-1">{t("shipping.customName")}</label>
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder={t("shipping.placeholderName")}
                  className="w-full rounded-md border border-gray-600 bg-gray-800 p-2 text-xs text-white placeholder-gray-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] text-gray-400 block mb-1">{t("shipping.customPhone")}</label>
                <input
                  type="tel"
                  value={customPhone}
                  onChange={(e) => setCustomPhone(e.target.value)}
                  placeholder={t("shipping.placeholderPhone")}
                  className="w-full rounded-md border border-gray-600 bg-gray-800 p-2 text-xs text-white placeholder-gray-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] text-gray-400 block mb-1">{t("shipping.customAddressField")}</label>
                <textarea
                  rows={3}
                  value={customAddress}
                  onChange={(e) => setCustomAddress(e.target.value)}
                  placeholder={t("shipping.placeholderAddress")}
                  className="w-full rounded-md border border-gray-600 bg-gray-800 p-2 text-xs text-white placeholder-gray-500 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none resize-none"
                />
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 rounded-2xl bg-gray-900 p-6 shadow-lg border border-gray-600">
          <div className="flex justify-between items-center text-xs font-semibold text-white">
            <p>{t("subtotal")}</p>
            <p className="text-indigo-400">฿{subtotal.toLocaleString()}</p>
          </div>
          <button 
            onClick={handleOpenPayment}
            disabled={cart.length === 0}
            className="mt-5 w-full rounded-md bg-indigo-500 py-2 text-xs font-bold text-white hover:bg-indigo-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t("checkoutBtn")}
          </button>
        </div>
      </div>

      {showQRModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/80 backdrop-blur-sm px-4">
          <div className="px-6 bg-gray-800 p-5 rounded-lg text-white text-sm transition max-w-[320px] w-full border border-gray-600 hover:border-gray-400">
            
            <div className="text-center">
              <h2 className="mt-2 text-2xl sm:text-3xl text-center font-semibold tracking-tight text-white">{t("modal.title")}</h2>
              <p className="text-[11px] text-gray-400 mt-1">{t("modal.subtitle")}</p>
            </div>

            <div className="mt-4">
              {error && (
                <div className="mb-3 rounded-lg bg-red-500/10 p-3 text-sm text-red-400 border border-red-500/20">
                  ⚠️ {error}
                </div>
              )}

              {success && (
                <div className="mb-3 rounded-lg bg-green-500/10 p-3 text-sm text-green-400 border border-green-500/20">
                  ✅ {success}
                </div>
              )}

              <div className="mx-auto flex flex-col items-center justify-center bg-white pt-4 pb-2 rounded-lg shadow-inner mb-4 w-full max-w-[220px]">
                <div className="relative bg-white rounded-lg flex items-center justify-center overflow-hidden w-[180px] h-[180px] p-0 border border-gray-200 shadow-sm mx-auto">
                  {qrValue && (
                    <div className="absolute inset-0 flex items-center justify-center scale-1000 transform">
                      <QRCodeSVG 
                        value={qrValue} 
                        size={180} 
                        level="H" 
                        marginSize={0} 
                      />
                    </div>
                  )}
                </div>
                <div className="text-center text-gray-900 border-t border-gray-100 pt-2 w-full">
                  <span className="text-xl font-extrabold text-indigo-600">฿{subtotal.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div>
                  <label className="text-sm text-gray-300 block tracking-tight mb-1.5">{t("modal.slipLabel")}</label>
                  <input
                    type="file"
                    accept="image/*"
                    required
                    onChange={handleFileChange}
                    disabled={isSending}
                    className="w-full text-xs text-gray-400 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-gray-700 file:text-white hover:file:bg-gray-600 cursor-pointer disabled:opacity-50"
                  />
                </div>

                {previewUrl && (
                  <div className="mt-2 flex justify-center border border-gray-600 rounded-lg bg-gray-900/50 p-1.5 max-h-28 overflow-hidden">
                    <img src={previewUrl} alt="Slip Preview" className="h-full object-contain rounded" />
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleConfirmPayment}
                disabled={isSending || !slipFile}
                className={`w-full rounded-lg bg-indigo-500 px-3 py-2.5 text-sm font-semibold text-white shadow hover:bg-indigo-400 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400 mt-2
                  ${isSending || !slipFile ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {isSending ? t("modal.loadingBtn") : t("modal.confirmBtn")}
              </button>

              <div className="text-center text-[10px] pt-3.5">
                <button 
                  type="button"
                  onClick={() => setShowQRModal(false)}
                  disabled={isSending}
                  className="text-gray-400 hover:text-white transition-colors focus:outline-none bg-transparent border-0 cursor-pointer"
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