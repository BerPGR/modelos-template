# Configurable local business previews

One Astro + Tailwind 4 codebase for concept previews of local businesses. A lead is added by creating one validated JSON file; niche design and page sections are shared.

## Start

```sh
npm install
npm run dev
```

Open the sample concepts:

- `/preview/casa-serena-porto/` — calm, spacious health studio (Portuguese)
- `/preview/atelier-luna/` — editorial beauty studio (Italian)
- `/preview/atelier-rose-nagelstudio-berlin/` — nail studio with manicure and nail art (German)
- `/preview/boulangerie-petit-matin/` — warm café and bakery (French)
- `/preview/northside-bike-repair/` — bold repair service (Dutch)

Sample brands, contact details, locations and service descriptions are fictional. Example content contains no reviews, ratings, prices or certifications. The photos are illustrative external Unsplash images and should be replaced with licensed business imagery before a real proposal is published.

The interface dictionaries cover Portuguese, Spanish, English, Italian, French, German, Dutch and Polish. Each business's name, service descriptions, hours and other details come from its config in the language set by `locale`.

## Add a lead in under two minutes

1. Copy the closest JSON file in `src/config/leads/` and change its `slug` to a lowercase URL-safe value.
2. Set the business name, category, city, country, locale (`pt`, `es`, `en`, `it`, `fr`, `de`, `nl` or `pl`), niche (`health`, `beauty`, `food`, `services`) and the supplied business details.
3. Use real service and opening-hour details only after confirmation. Reviews must be real and attributed; leave `reviews` empty otherwise. Do not invent a price or certification.
4. Choose an accessible `primaryColor`, provide a public hero image URL and save. Zod validates the config during Astro's build.
5. Open `/preview/<slug>/`. A preview is `noindex`, blocked in `robots.txt`, marked as a concept, and visibly labeled fictional when the config has `fictional: true`.

The base design is shared. Presets in `src/presets/index.ts` define typography, colors, layout variant and section order. Content stays in the config, so new leads do not require component edits. Optional sections render when data exists; the generic services and contact flow remain usable with the base fields.

## Build and screenshots

```sh
npm run build
npm run dev
# In another terminal, while the dev server runs:
npm run screenshot -- casa-serena-porto
```

Playwright captures the hero at 390×844 and 1440×900 into `output/`. Install the browser once if needed with `npx playwright install chromium`. Set `PREVIEW_BASE_URL` to capture from another running preview server.

## Proposal PDF

The proposal generator uses the same lead JSON and requires a quoted price, delivery estimate and at least one included item. Example:

```sh
npm run proposal -- src/config/leads/exemplo-barbearia.json "€490" "10 business days" "Responsive one-page website" "Local SEO basics" "WhatsApp contact setup"
```

The output is saved in `output/`. Generate this only after the lead has replied and the price, deadline and scope are known.

## Add a fifth niche

Add a new value to the niche enum in `src/config/business.schema.ts`, then create a matching entry in `src/presets/index.ts` with its own tokens, typography, variant and section order. Add any new layout styling in `BusinessSite.astro`; keep business-specific copy and data in JSON. Add at least one example lead to exercise the preset.

## Outreach workflow

Use the first contact to ask permission to share a short concept. Keep it personal and factual: mention one real observation, identify yourself, and make clear the sample is only a concept. After the business agrees, share a private preview link or a one-page PDF screenshot; a live preview makes it easier to imagine the finished site, while a PDF is convenient to review or forward. Do not build a full custom site before there is interest. Once the owner replies, confirm services, real photos, opening hours, address, booking/contact method, visual preferences and budget. Then send a proposal PDF with a defined scope, price and delivery estimate. After agreement, adapt the template, test the final site and publish it on the owner's domain.

For outreach in Germany, check the legal basis and channel rules before contacting cold leads. Under § 7(2) no. 2 UWG, advertising by electronic mail generally requires the recipient's prior express consent; the existing-customer exception in § 7(3) is narrow. A public email address is not itself consent. Do not assume a cold email or WhatsApp pitch is allowed just because a business publishes its contact details. Use a channel and process reviewed for the target country, and honor any objection immediately. See the [official text of § 7 UWG](https://www.gesetze-im-internet.de/uwg_2004/__7.html).

## Final-site mode

The shared component can render with `concept={false}` for a final build; this removes the preview `noindex` metadata and concept watermark. Before launch, replace sample photos and copy, verify all business facts, configure domain/title/description, add a real location and contact details, and add `LocalBusiness` JSON-LD for the confirmed business type. Keep preview deployments private or protected and do not publish a lead's branding as an official website without approval.
