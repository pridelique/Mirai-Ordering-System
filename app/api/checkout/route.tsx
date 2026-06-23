import { NextResponse } from "next/server"


export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const email = searchParams.get("email")

    if (!email) {
      return NextResponse.json({ items: [] })
    }

    const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbxa7aCmREartGzpItTFOzarzDU15_V5vhA__nNsRdwjV-5PRGrNZseUW46O2nU-RiXzdw/exec"

    const response = await fetch(`${GOOGLE_SHEET_URL}?email=${email}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: 'no-store'
    })

    const data = await response.json()
    return NextResponse.json({ items: data.items || [] })
  } catch (error) {
    console.error("GET Error:", error)
    return NextResponse.json({ error: "Failed to fetch cart" }, { status: 500 })
  }
}