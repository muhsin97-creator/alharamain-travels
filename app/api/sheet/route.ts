import { NextResponse } from "next/server"
import { addRow, sheetIsOn, toRow } from "@/lib/enquiry-sheet"

// Adds an enquiry from one of our forms to the enquiries sheet.
export async function POST(req: Request) {
    if (!sheetIsOn()) return NextResponse.json({ ok: true, skipped: "not configured" })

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
    const row = toRow(body.row ?? {})
    if (!row.Name || !row.Email) return NextResponse.json({ ok: false }, { status: 400 })

    const ok = await addRow(row)
    return NextResponse.json({ ok }, { status: ok ? 200 : 502 })
}
