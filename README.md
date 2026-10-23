# Instalaundry Dry Cleaners

Next.js recreation of the owner's Base44 design, with local image and font assets, seven service pages, responsive navigation and reduced-motion-aware entrances.

## Run

`npm.cmd install`, then `npm.cmd run dev` on Windows. Use `npm` on other systems. Production: `npm.cmd run build` and `npm.cmd run start`.

## Editing

- `app/business.ts`: confirmed address, phone, hours and navigation. Directions and metadata derive from these details.
- `app/page.tsx`: homepage content and sections.
- `app/services.ts`: service names, descriptions, images and slugs.
- `app/services/[slug]/page.tsx`: shared service-page template.
- `app/site-header.tsx`: transparent-to-white header and mobile menu.
- `app/site-footer.tsx`: logo, service links, contact information, opening hours and copyright.
- `app/enquiry-form.tsx`: form design. Email delivery is NOT configured. Fields and submission are disabled and the page directs visitors to call. No personal data is accepted or stored. Supply a receiving address and configure an email provider before enabling it; no success message or delivery claim is simulated.
- `app/globals.css` and `app/fonts.css`: responsive styles and locally hosted font declarations.
- `app/scroll-motion.tsx`: one-time scroll entrances. Reduced motion and keyboard focus are respected.

## Design assets

`public/images/base44` contains optimised copies of the owner's public Base44 preview imagery, plus its footer logo. The images are illustrative, not actual shop/staff/customer photographs. Original source mappings are in `docs/base44-assets.json`. `public/fonts` contains the Google Fonts Poppins and Open Sans files used by the reference. Older image assets are retained but are not used by this design.

The reference's service list is preserved. Unverified blanket process claims such as everything being hand-finished or checked twice were replaced with enquiry-led language. No reviews, invented prices, delivery promises or online booking are added. The blue service ribbon scrolls in a seamless 45-second loop, with hover pause and a visible pause/resume button. Reduced-motion mode displays all labels in a static wrapping list. Labels are maintained in `app/service-ribbon.tsx`.

Build output, preview screenshots, downloaded source bundles and local browser profiles are excluded from Git. The Base44 editor wrapper and its temporary access token are not part of the application.
