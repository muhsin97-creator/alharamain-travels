import { NextResponse } from "next/server"

// Adds each website enquiry as a row in the "Website Enquiries" tab of the AHT EOI spreadsheet.
// Dormant until SHEET_HOOK_URL and SHEET_HOOK_KEY are set in Vercel (the web app address of the sheet's own
// Apps Script, and the password it expects). The enquiry email never depends on this.
const COLUMNS = ["Enquiry", "Trip", "Name", "Mobile", "WhatsApp", "Email", "Travellers", "Children's ages", "City", "Dates", "Length of stay", "Package", "Flights", "Their note", "Website"]

export async function POST(req: Request) {
    const url = process.env.SHEET_HOOK_URL
    const key = process.env.SHEET_HOOK_KEY
    if (!url || !key) return NextResponse.json({ ok: true, skipped: "not configured" })

    // Only our own pages may write here
    const origin = req.headers.get("origin")
    if (!origin || new URL(origin).host !== req.headers.get("host")) return NextResponse.json({ ok: false }, { status: 403 })

    let body: { row?: Record<string, unknown>; botcheck?: string }
    try {
        body = await req.json()
    } catch {
        return NextResponse.json({ ok: false }, { status: 400 })
    }
    if (body.botcheck) return NextResponse.json({ ok: true })
    const given = body.row ?? {}
    const row = Object.fromEntries(COLUMNS.map((c) => [c, String(given[c] ?? "").slice(0, 1500)]))
    if (!row.Name || !row.Email) return NextResponse.json({ ok: false }, { status: 400 })

    try {
        const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, row }), signal: AbortSignal.timeout(20000) })
        const out = await res.json()
        if (!out.ok) throw new Error(out.error || `status ${res.status}`)
        return NextResponse.json({ ok: true })
    } catch (e) {
        console.error("Enquiry sheet failed", e instanceof Error ? e.message : e)
        return NextResponse.json({ ok: false }, { status: 502 })
    }
}
