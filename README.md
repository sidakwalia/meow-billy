# Meow Billy

A Next.js storefront for cat furniture with individual and wholesale enquiries.

## Local preview

Use Node 22 LTS or newer. Install dependencies with `npm ci` and run `npm run dev`. Open [the homepage](http://localhost:3000) or [the catalog](http://localhost:3000/products).

## Production and checks

Run `npm run build` then `npm start` for a production server. The app also supports standard Next.js hosting. Run `npm run check` for TypeScript and `npm test` after building for Playwright checks. The tests use installed Google Chrome and port 3108. They inspect enquiry links without sending messages.

## Content and release notes

- The [Wix catalog](https://www.meowbilly.com/products) provided 25 verifiable images. Its metadata indicated 29 entries. Review the four unverified entries before declaring the catalog complete. Model references use the gallery titles or filenames. Keep MB09 and MB009 distinct, along with similarly numbered pairs.
- Product names, descriptions and categories are editorial. Confirm them with Meow Billy before publication. No prices or dimensions are assumed.
- To add a model, append an entry in `lib/catalog.ts`, with a unique numeric ID and product code. Place the transparent cutout and full photo in `public/products` as `ID.webp` and `ID-original.webp`. Add the styled catalog photos in `public/collection` as `ID.webp` and `ID-sm.webp` at 640 and 320 pixels wide. Run `npm run thumbnails` and update the expected catalog count in the tests. Rebuild to regenerate detail pages and the sitemap.
- The original logo and product photography come from [Meow Billy](https://www.meowbilly.com/). The red and cream design uses the supplied visual reference for the cat artwork and nine product cards. The other cards pair the original products with matching room backgrounds. Full original product photos are available in the zoom viewer.
- Confirm the business number accepts WhatsApp and verify the destination domain in `lib/contact.ts` before launch. Enquiries open drafts in the visitor’s apps. This site does not store them or handle payments.
