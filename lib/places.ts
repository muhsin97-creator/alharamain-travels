// The places in "Discover the Two Holy Cities": what a tile needs, and nothing more.
// The full text of each place is in lib/place-stories.ts, which the explorer loads only when it is needed.
//
// `span` sets the tile's size in the grid. The orders below leave no empty cells at four columns or at two:
// "feature" is 2x2 (2x1 on phones), "wide" is 2x1, "single" is 1x1. Keep the sums right when adding a place.

export type City = 'makkah' | 'madinah'
export type PlaceKind = 'seerah' | 'museum'

export interface Place {
  slug: string
  city: City
  kind: PlaceKind
  name: string
  arabic: string
  line: string
  span: 'feature' | 'wide' | 'single'
  /** What the photo shows. Only write what can be seen in it. */
  alt: string
  /** Where the photo should stay centred when it is cropped. */
  focus?: string
  /** Photo file, when it is not /discover/<slug>.webp */
  image?: string
}

export const cities: Record<City, { name: string; arabic: string; line: string; image: string; alt: string; focus?: string }> = {
  makkah: {
    name: 'Makkah',
    arabic: 'مكة المكرمة',
    line: 'Home of the Kaaba, and the city where the Qur’an began to be revealed.',
    image: '/discover/masjid-al-haram.webp',
    alt: 'The Kaaba in the centre of Masjid al-Haram at sunset',
    focus: '50% 45%',
  },
  madinah: {
    name: 'Madinah',
    arabic: 'المدينة المنورة',
    line: 'The city that opened its doors to the Prophet ﷺ, and where he is buried.',
    image: '/discover/masjid-an-nabawi.webp',
    alt: 'The green dome and a minaret of the Prophet’s Mosque above the courtyard',
    focus: '50% 62%',
  },
}

export const places: Place[] = [
  // ---- Makkah, seerah: 13 places
  { slug: 'masjid-al-haram', city: 'makkah', kind: 'seerah', span: 'feature', name: 'The Kaaba and Masjid al-Haram', arabic: 'الكعبة والمسجد الحرام', line: 'The first mosque on earth, and the direction of every prayer.', alt: 'The Kaaba in the centre of Masjid al-Haram at sunset', focus: '50% 50%' },
  { slug: 'cave-of-hira', city: 'makkah', kind: 'seerah', span: 'wide', name: 'The Cave of Hira', arabic: 'غار حراء', line: 'Where the first words of the Qur’an were revealed.', alt: 'Jabal al-Nour, the mountain that holds the Cave of Hira, above a white mosque', focus: '50% 55%' },
  { slug: 'safa-and-marwah', city: 'makkah', kind: 'seerah', span: 'single', name: 'Safa and Marwah', arabic: 'الصفا والمروة', line: 'The two hills Hajar ran between, looking for help for her son.', alt: 'The long marble walkway between Safa and Marwah', focus: '60% 50%' },
  { slug: 'zamzam', city: 'makkah', kind: 'seerah', span: 'single', name: 'The well of Zamzam', arabic: 'بئر زمزم', line: 'The spring that rose for Hajar and her baby in an empty valley.', alt: 'The old metal well-head of Zamzam on display in a museum', focus: '48% 40%' },
  { slug: 'maqam-ibrahim', city: 'makkah', kind: 'seerah', span: 'single', name: 'Maqam Ibrahim', arabic: 'مقام إبراهيم', line: 'The stone Ibrahim stood on as the walls of the Kaaba rose.', alt: 'The gold and glass case of Maqam Ibrahim beside the door of the Kaaba', focus: '60% 40%' },
  { slug: 'cave-of-thawr', city: 'makkah', kind: 'seerah', span: 'single', name: 'The Cave of Thawr', arabic: 'غار ثور', line: 'Where the Prophet ﷺ and Abu Bakr stayed hidden for three nights.', alt: 'The large boulders at the Cave of Thawr, with Makkah in the haze behind', focus: '55% 50%' },
  { slug: 'hudaybiyah', city: 'makkah', kind: 'seerah', span: 'wide', name: 'Hudaybiyah', arabic: 'الحديبية', line: 'Where 1,400 Companions gave their pledge under a tree.', alt: 'The dark stone ruins of an old mosque at Hudaybiyah', focus: '55% 60%' },
  { slug: 'arafat', city: 'makkah', kind: 'seerah', span: 'wide', name: 'The plain of Arafat', arabic: 'عرفات', line: 'Where the Prophet ﷺ gave his Farewell Sermon.', alt: 'The steps up the rocky hill of Jabal al-Rahmah at Arafat', focus: '50% 60%' },
  { slug: 'masjid-al-bayah', city: 'makkah', kind: 'seerah', span: 'single', name: 'Masjid al-Bay’ah', arabic: 'مسجد البيعة', line: 'For the night the people of Madinah pledged to stand by the Prophet ﷺ.', alt: 'The old arches and open courtyard of Masjid al-Bay’ah', focus: '62% 55%' },
  { slug: 'masjid-al-jinn', city: 'makkah', kind: 'seerah', span: 'single', name: 'Masjid al-Jinn', arabic: 'مسجد الجن', line: 'Linked to the night the Prophet ﷺ recited the Qur’an to the jinn.', alt: 'Masjid al-Jinn and its minaret beside a street in Makkah', focus: '62% 50%' },
  { slug: 'al-mualla', city: 'makkah', kind: 'seerah', span: 'single', name: 'Al-Mu’alla cemetery', arabic: 'مقبرة المعلاة', line: 'The old cemetery of Makkah, where Khadijah is buried.', alt: 'Simple stones marking graves in al-Mu’alla cemetery', focus: '45% 50%' },
  { slug: 'jiranah', city: 'makkah', kind: 'seerah', span: 'single', name: 'Al-Ji’ranah', arabic: 'الجعرانة', line: 'Where the Prophet ﷺ set out for Umrah after Hunayn.', alt: 'Pilgrims in ihram in the arched doorway of the mosque at Ji’ranah', focus: '53% 55%' },
  { slug: 'tanim', city: 'makkah', kind: 'seerah', span: 'wide', name: 'Masjid Aishah at Tan’im', arabic: 'مسجد عائشة بالتنعيم', line: 'Where Aishah began the Umrah she had missed.', alt: 'The white minarets of Masjid Aishah at Tan’im', focus: '40% 45%' },
  // ---- Makkah, museums: 3
  { slug: 'hira-cultural-district', city: 'makkah', kind: 'museum', span: 'wide', name: 'Hira Cultural District', arabic: 'حي حراء الثقافي', line: 'Exhibitions on revelation and the Qur’an, at the foot of Jabal al-Nour.', alt: 'Jabal al-Nour, the mountain above Hira Cultural District', focus: '50% 55%' },
  { slug: 'two-holy-mosques-exhibition', city: 'makkah', kind: 'museum', span: 'single', name: 'Two Holy Mosques Architecture Exhibition', arabic: 'معرض عمارة الحرمين الشريفين', line: 'Old doors of the Kaaba, its wooden staircase and the well-head of Zamzam.', alt: 'The entrance of the Two Holy Mosques Architecture Exhibition in front of rocky hills', focus: '50% 60%' },
  { slug: 'clock-tower-museum', city: 'makkah', kind: 'museum', span: 'single', name: 'Clock Tower Museum', arabic: 'متحف برج الساعة', line: 'Four floors on time, the sun and the moon, above the Haram.', alt: 'The Makkah clock tower at dawn', focus: '50% 30%', image: '/gallery/clock-tower-dawn.jpg' },

  // ---- Madinah, seerah: 12 places
  { slug: 'masjid-an-nabawi', city: 'madinah', kind: 'seerah', span: 'feature', name: 'The Prophet’s Mosque', arabic: 'المسجد النبوي', line: 'The mosque the Prophet ﷺ carried bricks to build.', alt: 'The green dome and a minaret of the Prophet’s Mosque above the courtyard', focus: '58% 60%' },
  { slug: 'masjid-quba', city: 'madinah', kind: 'seerah', span: 'wide', name: 'Masjid Quba', arabic: 'مسجد قباء', line: 'Founded on his arrival. A prayer here has the reward of an Umrah.', alt: 'The white domes and minarets of Masjid Quba in daylight', focus: '50% 74%', image: '/register/quba.webp' },
  { slug: 'rawdah', city: 'madinah', kind: 'seerah', span: 'single', name: 'The Rawdah', arabic: 'الروضة الشريفة', line: 'A garden from the gardens of Paradise.', alt: 'The green dome of the Prophet’s Mosque seen through a star-shaped window', focus: '50% 48%' },
  { slug: 'al-baqi', city: 'madinah', kind: 'seerah', span: 'single', name: 'Al-Baqi', arabic: 'بقيع الغرقد', line: 'The resting place of many of the Prophet’s ﷺ family and Companions.', alt: 'Graves in al-Baqi with the minarets of the Prophet’s Mosque behind', focus: '78% 50%' },
  { slug: 'mount-uhud', city: 'madinah', kind: 'seerah', span: 'wide', name: 'Mount Uhud', arabic: 'جبل أحد', line: 'The mountain that loves us, and where seventy were martyred.', alt: 'The red slopes of Mount Uhud under a blue sky', focus: '50% 55%' },
  { slug: 'masjid-al-qiblatayn', city: 'madinah', kind: 'seerah', span: 'single', name: 'Masjid al-Qiblatayn', arabic: 'مسجد القبلتين', line: 'Linked to the day the qiblah turned to Makkah.', alt: 'The two white minarets of Masjid al-Qiblatayn on a hazy day', focus: '42% 45%' },
  { slug: 'dhul-hulayfah', city: 'madinah', kind: 'seerah', span: 'single', name: 'Dhul-Hulayfah', arabic: 'ذو الحليفة', line: 'The miqat of Madinah, where pilgrims enter ihram for Makkah.', alt: 'A long row of arches at the mosque of Dhul-Hulayfah', focus: '60% 50%' },
  { slug: 'badr', city: 'madinah', kind: 'seerah', span: 'single', name: 'Badr', arabic: 'بدر', line: 'Where just over 300 believers faced an army of a thousand.', alt: 'The open ground and hills at Badr', focus: '55% 55%' },
  { slug: 'masjid-al-ghamamah', city: 'madinah', kind: 'seerah', span: 'single', name: 'Masjid al-Ghamamah', arabic: 'مسجد الغمامة', line: 'On the open ground where the Prophet ﷺ led the Eid prayers.', alt: 'The stone walls and domes of Masjid al-Ghamamah at dusk', focus: '50% 40%' },
  { slug: 'the-trench', city: 'madinah', kind: 'seerah', span: 'wide', name: 'The Trench', arabic: 'الخندق', line: 'Where the Companions dug through cold and hunger to save Madinah.', alt: 'Stone steps up to a small old mosque at the site of the Trench', focus: '50% 45%' },
  { slug: 'masjid-al-jumuah', city: 'madinah', kind: 'seerah', span: 'wide', name: 'Masjid al-Jumu’ah', arabic: 'مسجد الجمعة', line: 'For the first Jumu’ah after he reached Madinah.', alt: 'The white dome and minaret of Masjid al-Jumu’ah under clouds', focus: '45% 65%' },
  { slug: 'masjid-al-ijabah', city: 'madinah', kind: 'seerah', span: 'wide', name: 'Masjid al-Ijabah', arabic: 'مسجد الإجابة', line: 'Where the Prophet ﷺ asked Allah for three things for his ummah.', alt: 'Masjid al-Ijabah and its minaret beside a street in Madinah', focus: '45% 55%' },
  // ---- Madinah, museums: 4
  { slug: 'prophets-biography-museum', city: 'madinah', kind: 'museum', span: 'single', name: 'Museum of the Prophet’s Biography', arabic: 'المعرض والمتحف الدولي للسيرة النبوية', line: 'The life of the Prophet ﷺ, told beside his mosque.', alt: 'The sign above the entrance of the museum of the Prophet’s biography', focus: '50% 40%' },
  { slug: 'prophets-mosque-exhibition', city: 'madinah', kind: 'museum', span: 'single', name: 'Prophet’s Mosque Architecture Exhibition', arabic: 'معرض عمارة المسجد النبوي', line: 'How the mosque grew, from palm trunks to today.', alt: 'A carved wooden door of the Prophet’s Mosque', focus: '55% 50%' },
  { slug: 'dar-al-madinah-museum', city: 'madinah', kind: 'museum', span: 'single', name: 'Dar Al Madinah Museum', arabic: 'متحف دار المدينة', line: 'Old Madinah, rebuilt as detailed models.', alt: 'Visitors inside the entrance hall of Dar Al Madinah Museum', focus: '50% 40%' },
  { slug: 'as-safiyyah-museum', city: 'madinah', kind: 'museum', span: 'single', name: 'As Safiyyah Museum and Park', arabic: 'متحف وبستان الصافية', line: 'Exhibitions and gardens a short walk from the mosque.', alt: 'The courtyard and green dome of the Prophet’s Mosque, near the museum', focus: '62% 50%' },
]

export const placeImage = (p: Place) => p.image ?? `/discover/${p.slug}.webp`
export const placeHref = (p: Pick<Place, 'city' | 'slug'>) => `/discover/${p.city}/${p.slug}`
/** The same page on the Australian and UK sites, so search engines show each country its own. */
export const placeLanguages = (path: string) => {
  const uk = `https://alharamaintravels.uk${path}/`
  return { 'en-AU': path, 'en-GB': uk, 'x-default': uk }
}
export const placesIn = (city: City, kind?: PlaceKind) => places.filter((p) => p.city === city && (!kind || p.kind === kind))
export const findPlace = (city: string, slug: string) => places.find((p) => p.city === city && p.slug === slug)
export const isCity = (v: string): v is City => v === 'makkah' || v === 'madinah'
