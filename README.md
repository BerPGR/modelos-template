# Local business concept sites

One Astro codebase for local-business previews. A lead is one validated JSON file; four niche presets control visual tokens, section order and localized copy. The UI supports Portuguese, Spanish, English, Italian, French, German, Dutch and Polish.

## Start the preview server

```sh
npm install
npm run dev
```

Open these routes on the same computer as the server:

- `/preview/casa-serena-porto/` — psychology studio, Portuguese
- `/preview/atelier-luna/` — beauty studio, Italian
- `/preview/boulangerie-petit-matin/` — café, French
- `/preview/northside-bike-repair/` — bike service, Dutch
- `/preview/atelier-rose-nagelstudio-berlin/` — nail studio, German

All five examples are clearly marked as fictional. Opening hours and addresses are sample data, and no example has invented reviews, ratings, prices or certifications. Their call-to-action links go to real sections within the concept; replace them with verified contact links before a real launch. Replace the illustrative photos with properly licensed business images before publishing.

## Architecture

- `src/config/leads/*.json`: one config per lead, including structured address, localized image alt text, services, galleries, opening hours, contact methods and FAQs.
- `src/presets/index.ts`: the four visual presets: health, beauty, food and local services.
- `src/presets/copy.ts`: localized section headings, how-it-works text and default niche CTAs for all eight locales.
- `src/i18n/index.ts`: shared interface labels and weekday names.
- `src/components/`: independently editable page sections and responsive image handling.
- `src/styles/site.css`: readable layout and preset variants; `global.css` contains the shared base styles and self-hosted font declarations.

The primary color is checked against the preset background at build time and must reach 4.5:1 contrast. The button text color is selected automatically from white or near-black for the stronger contrast. Invalid lead configs fail with the file path and field-level message.

Fonts are served from `public/fonts/`, with the corresponding licenses in `public/fonts/licenses/`. The browser requests only the active preset's font faces. Unsplash image URLs are transformed to responsive widths through `srcset` and capped widths; local lead photos can instead live under `public/images/` and use `/images/...` paths.

## Preview, build and screenshots

Preview routes are `noindex` and carry a concept watermark; `robots.txt` allows crawlers to see the `noindex` directive. The watermark sits above the floating WhatsApp action. These measures discourage indexing and clearly mark the draft; they are not access control. Use a private or password-protected host before sharing lead-specific work.

```sh
npm run build
npm run dev
# In a second terminal, while the dev server is running:
npm run screenshot -- --all
# Or capture one lead:
npm run screenshot -- atelier-rose-nagelstudio-berlin
```

Screenshots are the full first viewport at 390×844 and 1440×900, including the header. The script checks image loading, internal anchors, horizontal overflow and watermark/WhatsApp overlap, then saves images in `output/`. Install Playwright's browser once with `npx playwright install chromium` if needed. Set `PREVIEW_BASE_URL` to test another server.

## Add a lead

1. Copy the closest file in `src/config/leads/` and give it a unique URL-safe `slug`.
2. Set locale, niche, business name, localized category, headline, description and alt text. The niche's localized CTA is used unless `cta` overrides it.
3. Add real details only after confirmation. Use four distinct gallery images and concise alt text. Prefer licensed photos saved under `public/images/`; otherwise use resizable Unsplash image URLs.
4. Include a structured address. Add an email, phone or WhatsApp destination once verified; final-site configs marked `fictional: false` require at least one real contact method. Use complete seven-day hours if opening hours are part of the preview.
5. Add real reviews only with permission and attribution. Leave `reviews` empty otherwise. Do not invent prices or certifications.
6. Run `npm run build`; config validation runs as Astro generates the routes.

## Proposal PDF

The generator reads the same lead locale and requires both pricing options, scope, offer validity, next steps and your contact details. PDF headings are translated; write the scope and next steps in the lead's language. Copy `proposal.example.json` and replace every placeholder before generating:

```json
{
  "pricing": {
    "oneOffPlusCare": { "oneOff": "€…", "monthlyCare": "€… / month" },
    "noUpfrontMonthly": "€… / month"
  },
  "scope": ["Responsive website", "Local SEO setup"],
  "validUntil": "2026-12-30",
  "nextSteps": ["Confirm the scope", "Provide approved photos and business details"],
  "contact": { "name": "Your name", "email": "you@example.com", "phone": "+…", "website": "https://…" }
}
```

Then run:

```sh
npm run proposal -- src/config/leads/exemplo-nagelstudio-de.json proposal.json
```

The localized PDF is saved in `output/`. Send it after the business has asked for a quote; keep final prices and scope specific to the lead.

## Final-site mode and legal pages

The `/site/<slug>/` route renders the shared site with `concept={false}` and LocalBusiness JSON-LD containing a structured address, opening-hours specifications and `sameAs`. Final routes are generated only for configs marked `fictional: false`; update all sample fields with verified business information before enabling one. Add `websiteUrl`, `sameAs` links and actual contact details when confirmed. The matching `/site/<slug>/privacy/` and `/site/<slug>/legal/` pages have locale-specific placeholders. They are not complete legal documents; replace and review them for the business and country before publishing.

To add a fifth niche, add it to the schema, create visual tokens/order in `src/presets/index.ts`, and add all eight localized copy entries in `src/presets/copy.ts`. Keep lead-specific content in JSON.
