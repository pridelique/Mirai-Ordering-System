import { NextResponse } from "next/server"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const email = searchParams.get("email")

    if (!email) {
      return NextResponse.json({ items: [] })
    }

    const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbwRjFWw86JbEoXemvLFK5bv4Zb_hln9lZiRXrBb-ZqM1bFxbRnY5_3THzD9Yx0jscEDtg/exec"

    const response = await fetch(`${GOOGLE_SHEET_URL}?email=${email}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" }
    })

    const data = await response.json()
    return NextResponse.json({ items: data.items || [] })
  } catch (error) {
    console.error("GET Error:", error)
    return NextResponse.json({ error: "Failed to fetch cart" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbwRjFWw86JbEoXemvLFK5bv4Zb_hln9lZiRXrBb-ZqM1bFxbRnY5_3THzD9Yx0jscEDtg/exec"

    const response = await fetch(GOOGLE_SHEET_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(body),
    })

    await response.text()
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("POST Error:", error)
    return NextResponse.json({ error: "Server failed to send data" }, { status: 500 })
  }
}