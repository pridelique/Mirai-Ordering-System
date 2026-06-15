import { NextResponse } from 'next/server';
interface GoogleCell {
  v: string | number | null;
}
interface GoogleRow {
  c: (GoogleCell | null)[];
}
export async function GET() {
  const SHEET_ID = '1UJMYNqMcfV0TiH0oR5EOdM49pVS4jS3D_CSv3Hua1Bc';
  const TAB_NAME = 'ชีต1'; 
  
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${TAB_NAME}`;

  try {
    const res = await fetch(url, { next: { revalidate: 300 } });
    const text = await res.text();
    
    const jsonData = JSON.parse(text.substring(47, text.length - 2));
    const rows: GoogleRow[] = jsonData.table.rows;
    
    const priceMap: Record<string, number> = {};

    rows.forEach(row => {
    const name = row.c[0]?.v;  
    const price = row.c[1]?.v;
    if (typeof name === 'string' && name.trim() !== '') {
        priceMap[name] = typeof price === 'number' ? price : Number(price) || 0;
    }
    });

    return NextResponse.json(priceMap);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch prices' }, { status: 500 });
  }
}