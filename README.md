# Mayowa Ayeni — Portfolio

Next.js 16 + TypeScript + Tailwind CSS. Royal Current theme, light/dark mode, 7 pages.

## Run it

```bash
npm install
npm run dev
```
Open http://localhost:3000

## Where to edit things (you rarely need to touch page code)

| What | File |
|---|---|
| Name, email, GitHub, LinkedIn, tagline | `src/data/site.ts` |
| Projects (+ live iframe URL) | `src/data/projects.ts` |
| Experience, education, fellowships, skills | `src/data/experience.ts` |
| Field work photos & videos, certifications | `src/data/media.ts` |
| Colours | top of `src/app/globals.css` |
| Footer year | `src/components/Footer.tsx` |

## Adding your pictures

The site ships with placeholder pictures that say **"Replace: public/images/…"**.
The easiest way: put your photo in the same folder **with the same file name**, and replace the placeholder.

- Profile photo → `public/images/profile/mayowa.jpg` (portrait works best)
- Field work → `public/images/fieldwork/`
- Certificates → `public/images/certifications/`
- Project covers → `public/images/projects/`

Want different file names or more photos? Add or edit a line in `src/data/media.ts`.
Compress photos first at squoosh.app (WebP or JPG, under 500 KB).

## Adding more of anything

Copy one `{ ... }` block in the matching data file, paste it below, and change the text.
New projects get their own page automatically at `/projects/<slug>`.

## Videos

Upload to YouTube (unlisted is fine), then in `src/data/media.ts` uncomment the example line and paste the video ID.

## Contact form

Without setup, the form opens the visitor's email app. To receive messages directly,
create a free form at formspree.io and paste the ID into `formspreeId` in `src/data/site.ts`.

## Live previews (iframes)

Any project with a `liveUrl` shows the real site in a browser frame. Your own Vercel sites work.
Some big sites block being embedded; the frame then offers an "Open in new tab" button.

## Deploy

Push to GitHub, then import the repo on vercel.com. No settings needed.
