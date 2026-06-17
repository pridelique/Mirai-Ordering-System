import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const SHEET_ID = '1UJMYNqMcfV0TiH0oR5EOdM49pVS4jS3D_CSv3Hua1Bc'; 
  const TAB_NAME = 'Users'; 
  
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ message: "กรุณากรอกข้อมูลให้ครบถ้วน" }, { status: 400 });
    }

    const checkUrl = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${TAB_NAME}`;
    const checkRes = await fetch(checkUrl, { cache: 'no-store' }); 
    const checkText = await checkRes.text();
    const jsonData = JSON.parse(checkText.substring(47, checkText.length - 2));
    const rows = jsonData.table.rows;


    const isEmailExists = rows.some((row: any) => row.c[1]?.v === email);
    if (isEmailExists) {

      return NextResponse.json({ message: "อีเมลนี้ถูกใช้งานไปแล้ว กรุณาใช้อีเมลอื่น" }, { status: 400 });
    }


    const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwjvxsSf12L7Ty_SwaTJ96zgv5DBM3ScO9fVwUwjLi1XnmVfM7nOGK94_sSZgCxk46I6Q/exec";


    const saveRes = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    if (!saveRes.ok) {
      throw new Error("Failed to write data to Google Sheets");
    }

    console.log(`บันทึกสมาชิกใหม่ลง Google Sheets สำเร็จ: ${email}`);
    return NextResponse.json({ message: "ลงทะเบียนสมาชิกสำเร็จแล้ว!" }, { status: 201 });


  } catch (error) {
    console.error("Register Error:", error);
    return NextResponse.json({ message: "เกิดข้อผิดพลาดภายในระบบหลังบ้าน" }, { status: 500 });
  }
}