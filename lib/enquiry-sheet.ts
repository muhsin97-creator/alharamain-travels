// Every lead is a row in the "Website Enquiries" tab of the AHT EOI spreadsheet, whichever form it came from.
// Dormant until SHEET_HOOK_URL and SHEET_HOOK_KEY are set in Vercel (the web app address of the sheet's own
// Apps Script, and the password it expects). The enquiry email never depends on this.
const COLUMNS = ["Enquiry", "Trip", "Name", "Mobile", "WhatsApp", "Email", "Travellers", "Children's ages", "City", "Dates", "Length of stay", "Package", "Flights", "Their note", "Website"]

export type Row = Record<string, string>

/** Keeps only the sheet's own columns, as short text. */
export const toRow = (given: Record<string, unknown>): Row => Object.fromEntries(COLUMNS.map((c) => [c, String(given[c] ?? "").slice(0, 1500)]))

export const sheetIsOn = () => Boolean(process.env.SHEET_HOOK_URL && process.env.SHEET_HOOK_KEY)

/** Adds the row. Never throws: a failure is logged, because the email and the Brevo list do not depend on it. */
export async function addRow(row: Row): Promise<boolean> {
    try {
        const res = await fetch(process.env.SHEET_HOOK_URL!, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: process.env.SHEET_HOOK_KEY, row }), signal: AbortSignal.timeout(20000) })
        const out = await res.json()
        if (!out.ok) throw new Error(out.error || `status ${res.status}`)
        return true
    } catch (e) {
        console.error("Enquiry sheet failed", e instanceof Error ? e.message : e)
        return false
    }
}

interface SignUp { type?: string; email: string; name: string; phone: string; home?: string; interest: string; page: string }

/** Newsletter and app sign-ups, which have no row of their own yet. The enquiry forms send theirs to /api/sheet. */
export function signUpRow({ type, email, name, phone, home, interest, page }: SignUp): Row | null {
    const who = { Name: name || "Name not given", Email: email, Mobile: phone, WhatsApp: /^\+\d{8,15}$/.test(phone) ? `https://wa.me/${phone.slice(1)}` : "" }
    if (type === "newsletter") return toRow({ ...who, Enquiry: page.startsWith("/links") ? "Newsletter (links page)" : "Newsletter", Website: "alharamaintravels.com.au" })
    if (type !== "app") return null
    const joined = !interest || interest === "app-signup"
    const trip = joined ? "" : interest.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
    return toRow({ ...who, Enquiry: joined ? "App sign-up" : "App trip form", Trip: trip, City: home, Website: "App" })
}
