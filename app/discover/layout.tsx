import { Amiri_Quran } from 'next/font/google'

// For ayat and Arabic place names only. The rest of the site has no Arabic letters in its typeface.
const quran = Amiri_Quran({ weight: '400', subsets: ['arabic'], variable: '--font-quran', display: 'swap' })

export default function DiscoverLayout({ children }: { children: React.ReactNode }) {
  return <div className={quran.variable}>{children}</div>
}
