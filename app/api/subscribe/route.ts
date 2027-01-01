import { after, NextResponse } from "next/server"
import { addRow, sheetIsOn, signUpRow } from "@/lib/enquiry-sheet"

// Adds website and app sign-ups to Brevo. Dormant until BREVO_API_KEY is set in Vercel.
// Newsletter and app sign-ups also get a row in the enquiries sheet, so every lead is in one place.
// BREVO_LIST_ID: the one Brevo list that newsletter sign-ups and trip enquiries both join.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Which of our pages they were on
const pageOf = (req: Request) => {
    try {
        return new URL(req.headers.get("referer") || "").pathname
    } catch {
        return ""
    }
}

export async function POST(req: Request) {
    let body: { email?: string; name?: string; phone?: string; type?: string; home?: string; interest?: string }
    try {
        body = await req.json()
    } catch {
        return NextResponse.json({ ok: false }, { status: 400 })
    }
    const email = String(body.email || "").trim().toLowerCase()
    if (!EMAIL_RE.test(email)) return NextResponse.json({ ok: false }, { status: 400 })
    const phone = String(body.phone || "").replace(/[^\d+]/g, "")

    // After the reply is sent, so a slow sheet never holds anyone up
    const row = sheetIsOn() && signUpRow({ type: body.type, email, name: String(body.name || "").trim(), phone, home: body.home, interest: String(body.interest || ""), page: pageOf(req) })
    if (row) after(() => addRow(row))

    const apiKey = process.env.BREVO_API_KEY
    if (!apiKey) return NextResponse.json({ ok: true, skipped: "not configured" })

    const listEnv = process.env.BREVO_LIST_ID
    const listIds = String(listEnv || "")
        .split(",")
        .map((s) => Number(s.trim()))
        .filter((n) => Number.isInteger(n) && n > 0)

    const [first, ...rest] = String(body.name || "").trim().split(/\s+/)
    const attributes: Record<string, string> = {}
    if (first) attributes.FIRSTNAME = first.slice(0, 60)
    if (rest.length) attributes.LASTNAME = rest.join(" ").slice(0, 60)

    const save = (extra: Record<string, string>) =>
        fetch("https://api.brevo.com/v3/contacts", {
            method: "POST",
            headers: { "api-key": apiKey, "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ email, attributes: { ...attributes, ...extra }, listIds, updateEnabled: true }),
        })

    // Brevo refuses a number it dislikes or that another contact already has, so fall back to the email alone.
    const hasPhone = /^\+\d{8,15}$/.test(phone)
    let res = await save(hasPhone ? { SMS: phone } : {})
    if (hasPhone && res.status === 400) res = await save({})
    if (!res.ok && res.status !== 204) {
        console.error("Brevo subscribe failed", res.status, await res.text())
        return NextResponse.json({ ok: false }, { status: 502 })
    }
    return NextResponse.json({ ok: true })
}
