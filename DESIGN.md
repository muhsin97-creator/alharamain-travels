# Al-Haramain Travels design system

Redesigned 27 December 2026. The same system runs on alharamaintravels.com.au (this repo) and alharamaintravels.uk (static HTML).
The aim is modern, clean and minimal, and unmistakably ours. The owner strongly dislikes anything that looks AI-made.

## Never do these

- No small label above a heading (an "eyebrow"), in any style. The owner hates them.
- No capital-letter or letter-spaced text anywhere.
- No Poppins or Montserrat. No second typeface. The one exception is Amiri Quran (`font-quran`), for ayat and Arabic place names on the discover pages, because Hanken Grotesk has no Arabic letters.
- No cream or beige page backgrounds.
- No gold words inside headings. No centred section headings.
- No badges, pills or tags on top of photos. No icons in little boxes. No rows of identical white cards.
- No em dashes or en dashes in visible copy. Australian English.

## Signature

1. **The archway.** Key photos use the `arch` utility (round top, square base), the same shape as the register form. Trips stand side by side as an arcade, like the Haram's colonnade. Other photos use `rounded-2xl`.
2. **The two-tone sentence.** Every section opens with `<SectionHeading title intro />`: one large sentence, the title in black and the rest in grey at the same size. Keep the intro under about 14 words.

## Tokens (app/globals.css)

White `background` #ffffff, `surface` #f5f5f3 for alternate sections, `ink` #1c1c1c for headings, `muted-foreground` #66625c for body, `soft` #827e78 for the grey half of a statement only (large text), `border` #e4e3df, brand gold `primary` #daa260 for buttons, marks and focus only, `charcoal-deep` for the footer.

## Type

Hanken Grotesk for everything (`--font-hanken`), weight 600 for headings, 400 for body. Large type is tight: h1 -0.042em, statements -0.032em. Page h1 and section headings are left-aligned.

## Components

- `components/header.tsx`: transparent over a dark photo hero, white once scrolled. Every page starts with `PageHeader` or the home `Hero`.
- `components/SectionHeading.tsx`: the two-tone sentence. `light` on photos.
- `components/Points.tsx`: short facts as type, title running into its line. `ordered` only when order matters.
- `components/TripCard.tsx`: one arch with plain type beneath. `components/PostCard.tsx`: guides, as `lead`, `card` or `row`.
- `components/sections/ServiceList.tsx`: large list; pointing at a line changes the view through the arch.
- `components/ui/scroll-statement.tsx`: the track record sentence that darkens as you scroll.
- `components/EnquireAside.tsx`: the words beside every enquiry form.
- `components/ui/button.tsx`: liquid-glass pills (owner approved, keep). `components/ui/accordion.tsx`: questions with one line between them.
- `components/ui/field.tsx`: every form field. Labels above inputs.
- `components/sections/HolyCities.tsx`: the two city cards on the home page. A second photo opens through an archway on hover (on phones, as the card reaches the middle of the screen).
- `components/discover/*`: `CityExplorer` (Makkah and Madinah as two sliding panels, each with its own address), `PlaceTile`, `PlaceSheet` (opens a place over the grid, the address bar decides what is open) and `PlaceStory` (the words, shared with each place's own page).
- `components/video/UmrahFilm.tsx`: the owner's 6:32 cut of the Saudi Ministry of Hajj and Umrah's film, on the home page (`sections/HowToUmrah.tsx`) and in any guide that has a line reading `[[umrah-film]]`. Our own file in `public/videos/umrah-steps-*`, with our English captions; the owner does not want YouTube used, and has the Ministry's approval. Steps and times are in `lib/umrah-film.ts`. Keep the Ministry's logo and the thank-you line.
- `components/ui/reveal.tsx`: fades a block in as it enters the screen. Never wrap a whole article or any very tall block in it.
- Form fields stay at 16px or more, or iPhones zoom in. A thank-you message uses `SuccessTick` inside `role="status"`, which also keeps it in view on phones.
- Section padding `py-24 md:py-32`, width `container-x`. Icons (`lucide-react`) only where they do a job: play, arrows, close, social links.

## Content rules

- Photos only from `public/gallery`, `public/trips`, `public/services` and `public/register`, which are ours, and `public/discover`, which are licensed. Every licensed photo needs its entry in `lib/photo-credits.ts`, and any page showing one must show the credit. Never use a photo with a watermark removed. No Unsplash, no emoji. Look at a photo before captioning it: some file names in `public/trips` do not match what they show (`btb-quba-masjid` is the clock tower, `btb-uhud-ziyarah` is Masjid Quba, `btb-nabawi-gates` is Uhud).
- One CTA intent per page: the primary action is "Enquire now" (to `/contact`, or the on-page `#enquire` form on the home page, or `#enquiry` on trip pages). Secondary: "View Umrah trips" or "WhatsApp us".
- Do not invent prices, dates, statistics, scholar names or testimonials. Content comes from `lib/data.ts` and `content/blog/*.md`.
- Every page exports `metadata` with a unique title and description; add JSON-LD where a schema.org type fits.

## Places in Makkah and Madinah

Tiles are in `lib/places.ts`, the full text in `lib/place-stories.ts`, credits in `lib/photo-credits.ts`, share images in `public/discover/og/<slug>.jpg`. Adding a place there adds its tile, page, sitemap entry and llms.txt line. Rules: only places from the seerah, and Islamic museums. Every religious statement carries its source (Qur'an, Bukhari, Muslim, or a narration graded sahih). If a site is known only from the books of seerah or local tradition, say so in `known`. Never suggest a visit is part of Umrah when it is not. Keep the tile spans adding up to full rows of four and of two. The UK site shows the same places: after any change, run `node build-uk.mjs` in Downloads\Coding Project\aht-discover and push the UK repo.

## Blog

Travel advice boxes state the Smartraveller position on a date. When you touch a guide, check Smartraveller again and update the date.

Posts live in `content/blog/<slug>.md` with YAML frontmatter (`title`, `excerpt`, `date`, `author`, `category`, `readTime`, optional `image`). `lib/blog.ts` reads them on the server (`getAllPosts()`, `getPostBySlug()`). Adding a post = adding a file; the listing, sitemap and home "From the blog" pick it up automatically. See `content/blog/README.md`.
- Tables in guides with three or more columns turn into stacked rows on phones. `lib/table-labels.ts` puts each column's name above its value, so a normal markdown table is all a guide needs.
- The newsletter card (`NewsletterPopup`) waits while a film is playing or an enquiry form is on the screen. Keep that check if the card changes.
