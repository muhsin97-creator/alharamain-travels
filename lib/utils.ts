import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const PROPER = /^(Umrah|Hajj|Makkah|Madinah|Shaykhs?|Ziyaarah|Ziyarah|Ramadan|Haram|Kaaba|Islamic|Australian?|Qur|Sunnah)/

/** "Flight Bookings" to "Flight bookings", leaving names such as Umrah and Makkah alone. */
export function sentenceCase(text: string) {
  return text
    .split(" ")
    .map((w, i) => (i === 0 || PROPER.test(w) || /^[A-Z0-9]{2,}/.test(w) ? w : w.charAt(0).toLowerCase() + w.slice(1)))
    .join(" ")
    .replace(/-([A-Z])(?=[a-z])/g, (m) => m.toLowerCase())
}
