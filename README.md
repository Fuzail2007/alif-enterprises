# ALIF ENTERPRISES — Wholesale Website Starter

A modern, responsive, wholesale-only Next.js website with a public catalogue, indicative pricing support, WhatsApp quotation flow, Supabase product database and protected admin sign-in.

## Important before launch
This is a functional starter project, not a deployed/live store. Replace all sample product details and image URLs, add the real WhatsApp number, company contact details, verified business story, FSSAI/GST information (if applicable), and actual wholesale rates. Do not publish unverified claims or sample pricing.

## Requirements
- Node.js 20+
- A Supabase project
- A WhatsApp Business number in international format without `+` or spaces (India example: `91XXXXXXXXXX`)

## Run locally
1. Extract the ZIP.
2. Open the extracted folder in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Add your Supabase project URL, anon/public key and WhatsApp number.
6. In Supabase SQL Editor, run `supabase/schema.sql`.
7. In Supabase Authentication > Users, create an admin user with a strong password.
8. Run `npm run dev` and open http://localhost:3000.

## Pages
- `/` — homepage and public wholesale product catalogue
- `/wholesale` — bulk enquiry form; saves to Supabase and opens a prefilled WhatsApp message
- `/about` — company story placeholder
- `/contact` — WhatsApp contact
- `/admin` — admin sign-in and product CRUD

## Dynamic features
- Catalogue loads active products from Supabase; demo fallback products are shown until configured.
- Search and category filters.
- Product MOQ and optional indicative price fields.
- Admin can add, edit, delete, feature and hide products.
- Wholesale enquiries are stored in Supabase and prepared for WhatsApp.
- WhatsApp links use `NEXT_PUBLIC_WHATSAPP_NUMBER`.

## Security notes
- Never put a Supabase `service_role` key in browser environment variables.
- The included RLS policies allow public reads of active products and public enquiry submissions. Authenticated users can manage products and view enquiries. For a production system, restrict admin access to explicitly authorized users (for example, add an `admin` role table and policies checking that role); do not give ordinary customer accounts admin access.
- The current `/admin` route relies on Supabase authenticated status. Create only trusted admin accounts and do not enable public sign-ups.
- Add rate limiting / CAPTCHA to public enquiry submission before high-traffic production use.
- Review privacy, food labelling, FSSAI, GST, shipping and refund requirements with the business before launch.

## Current limitations
- No online payments or retail checkout by design.
- PDF price-list generation, daily rate scheduling, enquiry management screen, inventory tracking, order tracking and WhatsApp API automation are not yet included.
- Indicative price is stored as a product field; the catalogue currently focuses on requesting the current rate via WhatsApp. Add a display rule once verified prices are supplied.
- Replace remote demo images with licensed company product photography before launch.
