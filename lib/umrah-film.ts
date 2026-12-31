import { SITE_URL } from "@/lib/site";

// The owner's cut of the Saudi Ministry of Hajj and Umrah's film: only the steps of Umrah, 6:32 long. The owner has
// the Ministry's approval to use it. Keep their logo in the picture and the thank-you under the film.
// It is our own file, never YouTube. The English captions are ours too (public/videos/umrah-steps.en.vtt).
export const umrahFilm = {
  file: "/videos/umrah-steps-720.mp4",
  /** For a slow connection or data saver */
  smallFile: "/videos/umrah-steps-480.mp4",
  captions: "/videos/umrah-steps.en.vtt",
  title: "How to perform Umrah, step by step",
  owner: "Ministry of Hajj and Umrah, Saudi Arabia",
  ownerUrl: "https://www.haj.gov.sa/en",
  published: "2027-01-01T00:00:00+11:00",
  isoDuration: "PT6M32S",
  /** Seconds into the film */
  steps: [
    { at: 0, name: "Ihram for men", line: "What to wear, and what to avoid" },
    { at: 76.1, name: "Ihram for women", line: "Your normal clothes, with two exceptions" },
    { at: 98.9, name: "The miqat", line: "Your intention and the talbiyah" },
    { at: 128.2, name: "Tawaf", line: "Seven circuits of the Kaaba" },
    { at: 220.2, name: "Two rak’ahs", line: "Behind Maqam Ibrahim if there is room" },
    { at: 247.8, name: "Sa’i", line: "Seven lengths between Safa and Marwah" },
    { at: 340.8, name: "Cutting the hair", line: "Shave or trim, and your Umrah is complete" },
  ],
} as const;

export const umrahFilmJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: umrahFilm.title,
  description:
    "Each step of Umrah, shown by the Saudi Ministry of Hajj and Umrah: ihram, the miqat, tawaf, two rak'ahs, sa'i, and shaving or trimming the hair.",
  thumbnailUrl: `${SITE_URL}/gallery/kaaba.jpg`,
  uploadDate: umrahFilm.published,
  duration: umrahFilm.isoDuration,
  contentUrl: `${SITE_URL}${umrahFilm.file}`,
  creator: { "@type": "GovernmentOrganization", name: umrahFilm.owner, url: umrahFilm.ownerUrl },
};
