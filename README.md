# Chambers of Aakarshan Aditya

Website for Aakarshan Aditya, Advocate-on-Record, Supreme Court of India.

- `src/content.mjs` holds all copy (practice areas follow the verified blocks of `CONTENT/inex-aakarshan-aditya-v1.json`); `src/posts.mjs` holds his writing (from his LinkedIn posts). `scripts/build-pages.mjs` turns it into the HTML pages.
- `npm run dev` (port 5191), `npm run build`, `npm run preview` (port 4192).
- `npm run photos` rebuilds `public/images` from the client photographs in `PHOTO/`.

## Waiting on the client

- Office address (`site.address` in `src/content.mjs`; empty values are not shown).
- The contact form opens the visitor's email app addressed to the chambers. Set `site.formEndpoint` to send it directly instead.
- The domain used in `site.url`.
- His approval of the journey section (from his SuperLawyer interview and LinkedIn profile) and of the posts chosen for the Writing section.
- Whether he takes work in the eight further practice areas (Divorce & Family to Employment & Labour); they were added at the agency's instruction, not from his court record.

## Logo

The mark, the name and "Chambers of" are extracted from `LOGO/AAKARSHAN ADITYA.pdf` (middle direction) by `npm run logo` into `src/marks.js`. If the logo changes, run that, then `npm run dev` and `node scripts/precompile-morph.mjs` to regenerate `src/morph.js` (the precomputed mark-to-name morph).
