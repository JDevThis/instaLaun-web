# Instalaundry Dry Cleaners

A responsive Next.js website for the Dunstable shop. Run `npm.cmd run dev` on Windows (or `npm run dev` elsewhere). Production: `npm.cmd run build`, then `npm.cmd run start`.

## Where to edit

- `app/business.ts`: business name, telephone number and dial link, main address, opening hours, navigation, and hero image path/alt text/caption. Directions and metadata derive from these details.
- `app/page.tsx`: service descriptions, shop journey, About copy, accessibility and payment statements, and page structure.
- `app/globals.css`: colours, spacing, typography and responsive layout.
- `app/mobile-menu.tsx`: mobile navigation behaviour, including Escape, outside click and focus-leave dismissal.
- `app/layout.tsx`: page title and search description templates.

## Photos and content

`public/images/garment-care.webp` is temporary AI-generated illustrative imagery, explicitly labelled on the page. It is not the shop, staff or customer work. Replace the source, alt text and caption together in `app/business.ts` when an approved genuine photo is available. The full-resolution original is `public/images/garment-care.png`. Generation provenance and prompt are in `docs/imagery.md`.

The supplied company logo is used in the header and footer via Next.js Image. Replace `public/images/instalaundry-logo.png` to update the artwork. The original colours are bright blue #0178f0 and navy #131f50; smaller text and buttons use a darker accessible blue #0066cc. Palette tokens are in `app/globals.css`. Earlier screenshot assets remain unused reference material.

The displayed address is 140 High St S, Dunstable LU6 3HR. Hours and contact details are owner-confirmed. No alternative address, fabricated ratings/reviews, example prices, collection/delivery offers or unsupported guarantees are displayed. Same-day options are enquiries subject to garment and drop-off time. There is no online booking, tracking or payment feature. Phone links launch the dialler and directions links open Google Maps without an API key. No deployment has been performed.

## Motion

Hero content uses a 420ms entrance with 70ms stagger. `app/scroll-motion.tsx` progressively enhances `data-reveal` elements with one-time 380ms scroll entrances using IntersectionObserver and the Web Animations API. Content remains visible without JavaScript. Reduced-motion preferences disable entrances and lifts, including when changed during a visit; keyboard focus immediately reveals animated content. Hover lifts only apply to fine pointers. Styling and timing are in `app/globals.css`.
