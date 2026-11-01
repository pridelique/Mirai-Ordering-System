import { NextResponse } from "next/server"
import { supabaseAdmin } from "@/app/lib/supabase-server"
import { auth } from "@/auth"

const MAX_SLIP_SIZE = 10 * 1024 * 1024

export async function POST(request: Request) {
  const session = await auth()
  const email = session?.user?.email
  if (!email) {
    return NextResponse.json({ code: "default", message: "Please log in first" }, { status: 401 })
  }

  try {
    const form = await request.formData()
    const slip = form.get("slip")

    if (!(slip instanceof File) || slip.size === 0) {
      return NextResponse.json({ code: "noSlip" }, { status: 400 })
    }
    if (!slip.type.startsWith("image/") || slip.size > MAX_SLIP_SIZE) {
      return NextResponse.json({ code: "default", message: "Slip must be an image under 10 MB" }, { status: 400 })
    }

    let finalName = ""
    let finalPhone = ""
    let finalAddress = ""

    if (form.get("addressOption") === "custom") {
      finalName = String(form.get("name") ?? "").trim()
      finalPhone = String(form.get("phone") ?? "").trim()
      finalAddress = String(form.get("address") ?? "").trim()
      if (!finalName || !finalPhone || !finalAddress) {
        return NextResponse.json({ code: "default", message: "Missing shipping details" }, { status: 400 })
      }
    } else {
      const { data: user, error } = await supabaseAdmin
        .from("users")
        .select("name, phone, address")
        .eq("email", email)
        .single()

      if (error || !user?.name || !user?.phone || !user?.address) {
        return NextResponse.json({ code: "incompleteProfile" }, { status: 400 })
      }
      finalName = user.name
      finalPhone = user.phone
      finalAddress = user.address
    }

    const { count, error: countError } = await supabaseAdmin
      .from("cart")
      .select("id", { count: "exact", head: true })
      .eq("user_email", email)
      .eq("status", "pending")

    if (countError) throw countError
    if (!count) {
      return NextResponse.json({ code: "default", message: "Cart is empty" }, { status: 400 })
    }

    const ext = slip.name.split(".").pop() || "jpg"
    const fileName = `${email}_${Date.now()}.${ext}`

    const { error: uploadError } = await supabaseAdmin.storage
      .from("slips")
      .upload(fileName, slip, { contentType: slip.type })

    if (uploadError) throw uploadError

    const { data: { publicUrl } } = supabaseAdmin.storage
      .from("slips")
      .getPublicUrl(fileName)

    const { error: updateError } = await supabaseAdmin
      .from("cart")
      .update({
        status: "completed",
        slip_url: publicUrl,
        name: finalName,
        phone: finalPhone,
        shipping_address: finalAddress,
      })
      .eq("user_email", email)
      .eq("status", "pending")

    if (updateError) throw updateError

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("Payment Error:", error)
    return NextResponse.json({ code: "default" }, { status: 500 })
  }
}
