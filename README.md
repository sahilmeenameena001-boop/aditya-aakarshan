# Chambers of Aakarshan Aditya

Website for Aakarshan Aditya, Advocate-on-Record, Supreme Court of India.

- `src/content.mjs` holds all copy (practice areas follow the verified blocks of `CONTENT/inex-aakarshan-aditya-v1.json`); `src/posts.mjs` holds his writing (from his LinkedIn posts). `scripts/build-pages.mjs` turns it into the HTML pages.
- `npm run dev` (port 5191), `npm run build`, `npm run preview` (port 4192).
- `npm run photos` rebuilds `public/images` from the client photographs in `PHOTO/`.

## Waiting on the client

- Office address (`site.address` in `src/content.mjs`; empty values are not shown).
- The contact form opens the visitor's email app addressed to the chambers. Set `site.formEndpoint` to send it directly instead.
- Logo. The "AA" mark and wordmark are typeset placeholders.
- The domain used in `site.url`.
- His approval of the journey section (from his SuperLawyer interview and LinkedIn profile) and of the posts chosen for the Writing section.
- Whether he takes work in the eight further practice areas (Divorce & Family to Employment & Labour); they were added at the agency's instruction, not from his court record.
