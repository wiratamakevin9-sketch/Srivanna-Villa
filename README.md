# Srivanna Villa website

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide. Fully static, English (default) and Indonesian.

```bash
npm install
npm run dev      # http://localhost:3000  (redirects to /en/)
npm run build    # production build
npm start        # serve the production build
```

## Replace placeholders (nothing below is real yet)

| What | Where |
|---|---|
| WhatsApp number (digits, international format), domain | `.env.local`: `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_SITE_URL` (fallbacks in `src/content/site.ts`) |
| Email, Instagram, street address, Google Maps embed URL, directions URL | `src/content/site.ts`; then set `isPlaceholder: false` so address/phone/email appear in structured data |
| Villas (names, bedrooms, bathrooms, guests, size, facilities, highlights, overview, photo) | `src/content/villas.ts`; add an object to add a villa, its page and sitemap entry follow automatically |
| Gallery photos | `src/content/gallery.ts`; put files in `public/` and set `src` |
| Copy, both languages | `src/i18n/en.json`, `src/i18n/id.json` |
| Hero / about / experience photos | pass `src` to the `Photo` component in `src/components/sections/` |
| Open Graph card | `src/app/[lang]/og/route.tsx` (branded placeholder) |
| Reviews | `home.testimonials` in the dictionaries; the placeholder state shows until reviews are added |

`isPlaceholder`, "TBC" values and "Placeholder photo" labels are intentional: nothing is invented.

## Structure

`src/app/[lang]/` pages and layout · `src/components/{layout,sections,ui,villa,booking,seo}` · `src/content/` data (CMS-ready via `getVillas()` / `getVilla()`) · `src/i18n/` dictionaries · `src/lib/` WhatsApp link builder, SEO metadata, JSON-LD.
