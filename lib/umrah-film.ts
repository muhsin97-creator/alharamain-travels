// "How to Perform Umrah Step-by-Step", the Saudi Ministry of Hajj and Umrah's own film, played from its
// official YouTube channel (@SaudiMOHU). It is theirs, under the standard YouTube licence: embed it and credit it,
// never host a copy. The first three minutes cover booking and packing, so we open at ihram.
export const umrahFilm = {
  id: "g_SoN1obe40",
  title: "How to Perform Umrah Step-by-Step",
  owner: "Ministry of Hajj and Umrah, Saudi Arabia",
  ownerUrl: "https://www.youtube.com/@SaudiMOHU",
  published: "2026-12-13T06:51:18-08:00",
  isoDuration: "PT12M26S",
  /** Seconds into the film, from the Ministry's own chapters */
  steps: [
    { at: 189, name: "Ihram", line: "What to wear, and what to avoid" },
    { at: 310, name: "The miqat", line: "Your intention, and the way to Makkah" },
    { at: 425, name: "Tawaf", line: "Seven circuits of the Kaaba" },
    { at: 490, name: "Two rak’ahs", line: "Behind Maqam Ibrahim if there is room" },
    { at: 540, name: "Sa’i", line: "Seven lengths between Safa and Marwah" },
    { at: 645, name: "Cutting the hair", line: "Shave or trim, and your Umrah is complete" },
  ],
} as const;

export const umrahFilmUrl = `https://www.youtube.com/watch?v=${umrahFilm.id}`;

export const umrahFilmJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: umrahFilm.title,
  description:
    "The Saudi Ministry of Hajj and Umrah shows each step of Umrah: ihram, the miqat, tawaf, two rak'ahs, sa'i, and shaving or trimming the hair.",
  thumbnailUrl: `https://i.ytimg.com/vi/${umrahFilm.id}/hqdefault.jpg`,
  uploadDate: umrahFilm.published,
  duration: umrahFilm.isoDuration,
  embedUrl: `https://www.youtube.com/embed/${umrahFilm.id}`,
  url: umrahFilmUrl,
  creator: { "@type": "GovernmentOrganization", name: umrahFilm.owner, url: umrahFilm.ownerUrl },
};
