# Aakarshan Aditya Law Chambers

Website for Aakarshan Aditya, Advocate-on-Record, Supreme Court of India.

- `src/content.mjs` holds all copy. `scripts/build-pages.mjs` turns it into the HTML pages.
- `npm run dev` (port 5191), `npm run build`, `npm run preview` (port 4192).
- `npm run photos` rebuilds `public/images` from the client photographs in `PHOTO/`.

## Waiting on the client

- Phone, email, address and LinkedIn (`site` in `src/content.mjs`; empty values are not shown).
- Where the contact form should send (`site.formEndpoint`).
- Logo. The "AA" mark and wordmark are typeset placeholders.
- Confirmation of the practice area copy, the city (New Delhi) and the domain used in `site.url`.
