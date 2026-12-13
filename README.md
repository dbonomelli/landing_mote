# Mote Donde La Tia Nena

A small, responsive Spanish-language landing page for a mote con huesillo business in Plaza Arica, near Maipú, Santiago. Built with Next.js App Router, React, and TypeScript. Source code and documentation are in English.

## Local development

Use Node.js 24 LTS (the version is in `.nvmrc`). No API keys or database are required.

```sh
nvm use
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Changes to source files reload automatically. Restart the server after changing `.env.local`.

## Configuration

`config/business.ts` is the source for cup sizes, prices, the sharing promotion, and contact/map settings.

| Environment variable | Purpose | Default |
| --- | --- | --- |
| `WHATSAPP_PHONE` | Public business number in international format, including country code (digits only recommended). | Empty |
| `MAP_QUERY` | Coordinates or address shared by the map and directions link. | `-33.5014011,-70.7642668` |

The default coordinates are the exact business pin from the Google Maps link supplied by the owner: https://maps.app.goo.gl/gDD22X3eD9uM8HtBA.

The floating “¿Te ayudamos?” button is **temporarily hidden** while the owner chooses the contact number. `getBusinessConfig().isContactEnabled` is `false`; setting `WHATSAPP_PHONE` alone does not show it. When the owner is ready, set the number and change `isContactEnabled` to `true` in `config/business.ts`. The existing widget and URL builder are retained: a valid number opens `wa.me` with a Spanish greeting; a missing/invalid number shows visiting details rather than an invented recipient. No message is sent automatically. Do not commit the owner's number. This is a public contact number once enabled, not a secret API credential.

These variables are read on the server at request time, so the Docker image does not need rebuilding to update them. On Vercel, add them to the appropriate project's environment and redeploy to apply environment changes.

Cup prices: small $2,000 CLP, medium $2,500 CLP, large $3,500 CLP.

The **Promociones** section shows the owner's current sharing pack: 5 liters of juice, 15 peaches (huesillos), and 1 kilogram of mote for $18,000 CLP. Pickup only at Plaza Arica from 12:00 to 15:00; reserve one day ahead with a $5,000 CLP deposit. The general opening hours remain 11:00–19:00. Update `sharingPromotion` when the offer changes. No cup volumes, business history, phone number, or domain have been invented.

## Appearance

The header's **Tema** selector offers **Sistema**, **Claro**, and **Oscuro**. The default follows the device’s color preference and responds to system changes. An explicit selection is saved locally in the browser and restored before first paint; switching back to Sistema removes the override. With blocked browser storage, the selector still works for the current page. Without JavaScript, the page follows the system theme through CSS.

The dark palette preserves the slate, cream, copper, and gold branding across the header, hero, cup cards, promotion, and footer. The embedded Google Map is controlled by Google and may retain its own color scheme.

## Docker

Build and run the production app locally:

```sh
docker compose up --build
```

Open http://localhost:3000. Compose reads optional environment overrides from a root `.env` file or the shell (not `.env.local`):

```sh
cp .env.example .env
# Edit .env to set the business WhatsApp number if desired.
docker compose up --build
```

Alternatively:

```sh
docker build -t mote-landing .
docker run --rm -p 3000:3000 --env-file .env mote-landing
```

The multi-stage image uses Next.js standalone output and runs as a non-root user. This is a production preview, not a hot-reloading development container. Use `npm run dev` for hot reload. `.env` files are excluded from Docker build context and Git.

## Atomic design

```text
app/                       Next.js routes, metadata, global styles
components/atoms/          Icons, illustration, section heading
components/molecules/      Brand, price card, theme selector, contact button
components/organisms/      Header, hero, menu, promotions, visit section, footer
components/templates/      Landing page composition
config/business.ts         Business configuration and prices
lib/contact.ts             WhatsApp and map URL builders
lib/theme.ts               Theme preference normalization and first-paint script
tests/                     URL, configuration, and theme regression tests
```

The drink illustration is original inline SVG. `public/tia-nena-logo.webp` is the owner's circular logo, cropped from the supplied screenshot with a transparent exterior; it is reused in the header/footer and favicon. The cream, dark slate, copper, and muted gold palette complements it. There are no external stock images, tracking scripts, or downloaded fonts. Only the theme selector and the retained (currently hidden) contact widget need client-side state. The embedded Google Map is lazy-loaded and needs internet access; the directions link is also available if the embed is blocked. Animations are limited to a short hero entrance and hover transitions, and respect reduced-motion preferences.

## Checks

```sh
npm test
npm run typecheck
npm run build
npm start
```

GitHub Actions runs the tests, TypeScript check, and production build for pull requests. There are no pre-commit hooks in this repository.

## Deployment

The repository has previous Vercel deployment records, but its GitHub integration and production project settings are managed outside this codebase. No GitHub Actions deployment workflow or new hosting provider is configured by this change. Import/connect this repository to the existing Vercel project if needed; Next.js is detected automatically. Set Node.js to 24 and configure the public contact number in the Vercel environment. The build is `npm run build`.

No `.cl` domain is registered or configured. A domain can be connected through the existing Vercel project after the owner chooses and registers one. Do not merge or publish without the owner's approval.
