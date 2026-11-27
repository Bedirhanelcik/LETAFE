<div align="center">

# LETAFÉ

**Your Skin, Understood.**

AI-powered cosmetic skin analysis: clear scores, an estimated skin age and visual skin maps from a single photo.

</div>

---

## Overview

LETAFÉ is a web application for cosmetic skin analysis. A visitor uploads one clear, front-facing selfie. After giving explicit consent, they receive a structured report about the visible condition of their skin.

The analysis comes from the [YouCam AI Skin Analysis API](https://yce.perfectcorp.com/ai-api) by Perfect Corp. LETAFÉ is the product experience around it: an editorial landing page, a guided upload flow and a results dashboard. Every score and visual overlay shown to the user comes directly from the API response. The app does not calculate, adjust or invent results.

> LETAFÉ is a cosmetic analysis tool for informational purposes. It is not a medical device and does not provide medical diagnosis, treatment or advice.

## Screenshots

The results screenshots come from a real analysis of the site's hero portrait.

| Home | About |
| --- | --- |
| ![Home](docs/home.jpg) | ![About](docs/about.jpg) |

| Analyze | Results |
| --- | --- |
| ![Analyze](docs/analyze.jpg) | ![Results](docs/results.jpg) |

| Heatmap view | Share your results |
| --- | --- |
| ![Heatmap view](docs/results-heatmap.jpg) | ![Share panel](docs/share-results.jpg) |

| Footer (Turkish) | Mobile (Turkish) |
| --- | --- |
| ![Footer with KALORİCİ](docs/footer-kalorici.jpg) | ![Mobile layouts](docs/mobile.jpg) |

## Features

- **Landing experience.** An editorial homepage with a facial-scanning animation (SVG mesh, landmarks and scan line) layered over the hero portrait without altering the image, plus a short brand intro shown once per browser session.
- **Guided analysis flow.** Drag-and-drop or file-picker upload, live preview, photo requirements, a bilingual (EN/TR) consent step and an animated progress state.
- **Results dashboard.** Overall score, skin age, highest and lowest scoring concerns, and a scored card for every concern.
- **Visual skin maps.** Original, Heatmap and Mask views for each concern, plus per-region detail where the API returns it.
- **Helpful errors.** Clear messages for common photo problems, such as no face detected, the face too small or the photo too dark.
- **Responsive throughout.** Layouts designed separately for phones, tablets and desktop, including a full-screen mobile menu and a swipeable concern selector on small screens.
- **Accessible motion.** Animations respect the `prefers-reduced-motion` setting.
- **Three languages.** The entire site, including results, errors, consent, the privacy notice and share messages, is available in English, Turkish and French. It always opens in English; a chosen language is kept for the rest of the browser session.
- **Share your results.** A share panel creates a polished result image (Instagram post 4:5 or Story/Status 9:16) and a ready-to-copy message from the real analysis values, with WhatsApp, Instagram, email, copy and download actions. The user's photo is never included.
- **Privacy notice.** A full notice at `/privacy`, in every supported language.

## Skin analysis

Each analysis evaluates eight cosmetic concerns. Each one receives a score from 1 to 100, where higher means healthier-looking skin.

| Concern      | What it reflects                                         |
| ------------ | -------------------------------------------------------- |
| Texture      | Smoothness and evenness of the skin's surface            |
| Pores        | Visibility of pores across the face                      |
| Redness      | Areas of visible redness and uneven tone                 |
| Dark Circles | Shadowing and discoloration beneath the eyes             |
| Wrinkles     | Fine lines and wrinkles around expressive areas          |
| Hydration    | Visible signs of moisture                                |
| Radiance     | Luminosity and glow of the complexion                    |
| Oiliness     | Shine and visible oil, often in the T-zone               |

The report also includes an **overall skin score** and an **estimated skin age** whenever the API returns them.

### Photo modes

The app chooses the analysis mode automatically from the photo's resolution (`lib/image.ts`, `lib/skin.ts`):

| Mode | Shortest side   | API actions                      |
| ---- | --------------- | -------------------------------- |
| HD   | ≥ 1080 px       | `hd_texture`, `hd_pore`, …       |
| SD   | 480 – 1079 px   | `texture`, `pore`, …             |

Photos smaller than 480 px on their shortest side are rejected with a clear message.

### Heatmap and mask visualization

For every concern, the API returns a mask image that shows where that concern appears on the face. The results viewer offers three views:

- **Original:** the uploaded photo.
- **Heatmap:** the concern's mask overlaid on the photo.
- **Mask:** the mask over a dimmed photo, so the affected areas stand out.

Selecting a concern, or one of its regions, switches the overlay instantly. All mask images are preloaded once results arrive.

## Technology

| Area        | Stack                                                                  |
| ----------- | ---------------------------------------------------------------------- |
| Framework   | [Next.js](https://nextjs.org) 16 (App Router, Cache Components)        |
| UI          | [React](https://react.dev) 19, TypeScript 5                            |
| Styling     | [Tailwind CSS](https://tailwindcss.com) 4 with project design tokens   |
| Motion      | [Motion](https://motion.dev) (`motion/react`)                          |
| Icons       | [Phosphor Icons](https://phosphoricons.com)                            |
| Typography  | Instrument Serif and Geist, via `next/font`                            |
| Analysis    | YouCam AI Skin Analysis API (server-to-server)                         |
| Hosting     | [Vercel](https://vercel.com)                                           |

## Project structure

```text
app/
  layout.tsx              Root layout: fonts, metadata, header, footer, brand intro
  template.tsx            Page transition wrapper
  page.tsx                Home
  about/page.tsx          About
  analyze/page.tsx        Analysis flow and results
  privacy/page.tsx        Privacy notice (server metadata; content in components/privacy)
  api/analyze/
    route.ts              POST: uploads the photo to YouCam and starts a task
    [taskId]/route.ts     GET: returns the task status and results
  globals.css             Design tokens, intro and animation keyframes
  icon.svg                Favicon
components/
  SkinApp.tsx             Analysis state machine: upload, polling, errors
  analyze/Studio.tsx      Upload, requirements, consent and progress UI
  analyze/Results.tsx     Results dashboard and photo viewer
  home/                   Hero, facial-scan overlay and landing sections
  about/AboutContent.tsx  About page content
  privacy/PrivacyContent.tsx  Privacy notice content
  share/                  Share panel, result-image renderer and share helpers
  i18n/LocaleProvider.tsx Language store, translation context and document metadata
  LanguageSwitcher.tsx    Language selector in the navigation
  SiteHeader.tsx          Navigation and mobile menu
  SiteFooter.tsx          Footer
  Intro.tsx               Brand intro animation
  concerns.tsx            Concern names, icons and descriptions
  ui.tsx                  Shared UI primitives (buttons, reveal, headings)
lib/
  youcam.ts               Server-only YouCam API client
  skin.ts                 API types, response parsing, labels, error messages
  image.ts                In-browser photo preparation (resize, JPEG re-encode)
  operator.ts             Operator (data controller) details for the privacy notice
  i18n/config.ts          Supported languages and defaults
  i18n/dictionaries/      One dictionary per language (en.ts is the reference shape)
public/brand/
  portrait.png            Hero portrait
```

## How an analysis works

1. **Prepare.** The browser resizes the photo (long side ≤ 2560 px) and re-encodes it as a JPEG under 4 MB, which also strips embedded metadata. It then picks HD or SD mode.
2. **Start.** `POST /api/analyze` sends the photo to the server, which:
   - requests an upload slot from YouCam (`/v2.0/file`),
   - uploads the photo,
   - creates a skin-analysis task (`/v2.1/task/skin-analysis`).
3. **Poll.** The browser calls `GET /api/analyze/[taskId]` every 2.5 seconds, for up to 3 minutes.
4. **Present.** When the task succeeds, the response is parsed into concerns, the overall score and skin age, and the results dashboard is shown.

The API key is only ever used on the server, in `lib/youcam.ts`.

## Getting started

### Prerequisites

- **Node.js 20.9 or newer**
- **npm**
- **A YouCam API account** with available API units

### Installation

```bash
git clone <your-repository-url> letafe
cd letafe
npm install
```

### Environment variables

Copy `.env.example` to `.env.local` in the project root and fill in your key:

```bash
YOUCAM_API_KEY=your_youcam_api_key
```

| Variable         | Required | Description                                       |
| ---------------- | -------- | ------------------------------------------------- |
| `YOUCAM_API_KEY` | Yes      | Server-side key for the YouCam AI Skin Analysis API |
| `NEXT_PUBLIC_SITE_URL` | No | Public site URL used in share images, copied messages, WhatsApp and email links. Production: `https://letafe.vercel.app` (also the built-in fallback). Leave unset locally to link to your dev origin. |

`.env*` files are listed in `.gitignore`, so `.env.local` is never committed. Never prefix `YOUCAM_API_KEY` with `NEXT_PUBLIC_`: the key must stay on the server. (`NEXT_PUBLIC_SITE_URL` is public by design and contains no secret.)

### YouCam API configuration

1. Create an account on the [YouCam AI API console](https://yce.perfectcorp.com/ai-api).
2. Generate an API key and add API units to your account.
3. Put the key in `.env.local` as `YOUCAM_API_KEY`.

Each completed analysis uses API units from your account.

## Development

```bash
npm run dev      # Start the development server at http://localhost:3000
npm run lint     # Run ESLint
npx tsc --noEmit # Type-check the project
```

## Production build

```bash
npm run build    # Create an optimized production build
npm run start    # Serve the production build at http://localhost:3000
```

The home, About, Analyze and Privacy pages are pre-rendered as static pages. Only the two `/api/analyze` routes run on the server per request.

## Deploying to Vercel

1. Push the repository to GitHub, GitLab or Bitbucket.
2. In Vercel, choose **Add New → Project** and import the repository. The Next.js framework preset is detected automatically.
3. Under **Settings → Environment Variables**, add `YOUCAM_API_KEY` for the environments you use (Production, and Preview if needed).
4. Deploy. If you add or change the variable later, redeploy so the change takes effect.

The browser compresses photos to under 4 MB before upload, which keeps requests within Vercel's request-body limit for serverless functions.

## Privacy, consent and security

- **Explicit consent first.** The analysis button stays disabled until the user reads the privacy notice and gives explicit consent in English and Turkish, including consent to the transfer to YouCam in the USA.
- **No storage.** LETAFÉ has no database. Photos are forwarded to YouCam only while an analysis runs, and results live only in the user's open browser tab. YouCam's own retention terms are described in the privacy notice.
- **Minimal data.** No accounts, names or email addresses are collected, and the site uses no cookies, analytics or advertising trackers. Re-encoding the photo removes embedded metadata such as location.
- **Server-only credentials.** `YOUCAM_API_KEY` is read only in `lib/youcam.ts`, which is marked `server-only`, so the build fails if client code ever imports it. The key never reaches the browser.
- **Developer data stays private.** Raw API requests and responses are never shown in the interface. They are written to the browser console only in development mode.
- **Usage costs.** Every analysis spends API units, and anyone who can open the site can start one. Before a public launch, consider rate limiting, bot protection or access control on `/api/analyze`.
- **Not medical.** Results describe visible, cosmetic characteristics only.

### Before publishing

- Review the operator details in `lib/operator.ts`, and update the privacy notice's "last updated" date (`privacy.updatedDate` in each dictionary) whenever the notice changes.
- Keep the privacy notice consistent with your actual hosting region and service providers.

## Languages

Translations live in `lib/i18n/dictionaries/`, one file per language. `en.ts` defines the shape; TypeScript rejects any dictionary with a missing or extra key. To add a language, create a dictionary, register it in `lib/i18n/dictionaries/index.ts` and add it to `LOCALES` in `lib/i18n/config.ts`.

The server renders English; the chosen language is applied in the browser and stored in session storage, so every new visit starts in English.

## Sharing results

The share image is drawn on a canvas in the browser from the parsed API response: overall score, skin age (when returned) and the concern scores the user selects. The photo is never drawn. Platform behaviour:

| Action | Phones (native share sheet available) | Desktop / unsupported browsers |
| --- | --- | --- |
| WhatsApp | Shares the post image with the message | Opens `wa.me` with the message |
| WhatsApp Status, Instagram Story | Shares the 9:16 image | Downloads the 9:16 image and copies the caption |
| Instagram Post | Shares the 4:5 image | Downloads the 4:5 image and copies the caption |
| Email | Opens the mail app; image attachable via the share sheet | Opens the mail app; image offered as a download to attach |

Websites cannot post to Instagram or WhatsApp directly; these flows hand the image and text to the apps the user chooses.

## Troubleshooting

| Message or code                 | What to do                                                   |
| ------------------------------- | ------------------------------------------------------------ |
| `error_src_face_too_small`      | Use a closer photo; the face should fill most of the width   |
| `error_src_face_out_of_bound`   | Center the face fully within the frame                       |
| `error_lighting_dark`           | Retake the photo in even, bright light                       |
| `error_no_face`                 | Use a clear, front-facing photo of one face                  |
| `error_pose`                    | Look straight into the camera                                |
| `CreditInsufficiency`           | Add API units to your YouCam account                         |
| "The analysis couldn't be started" | Check that `YOUCAM_API_KEY` is set and valid, then restart the server |
| Edits don't appear in `npm run dev` | If the project is inside a synced folder (e.g. OneDrive), file changes can be missed. Stop the server, delete `.next/dev` and start it again |

## Acknowledgements

LETAFÉ began from the open-source *Skinsight* demo and has since been redesigned and rebuilt as a standalone product. Skin analysis is provided by Perfect Corp.'s YouCam AI Skin Analysis API.
