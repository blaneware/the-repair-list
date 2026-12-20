# The Repair List

A public directory of US sewing machine and vintage sewing repair shops, including shops that publish a mail-in option.

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

Local form submissions are stored in `.pglite/`. Published hosting uses Postgres when `DATABASE_URL` is set.

## Update the directory

Shop records live in `src/data/shops.json`. Add or correct a shop only after checking the shop's own website. If a phone number, address, or policy is not published, leave it empty and say so in `unverified`.

Useful fields:

- `state`: two-letter USPS code
- `brands`: brands named on the shop's pages
- `specialties`: `vintage`, `sergers`, `embroidery`, `industrial`, `longarm`
- `services`: `mail-in`, `drop-off`, `house-calls`
- `status`: `accepting`, `waitlist`, or `confirm`
- `lastVerified`: the date the source pages were checked

State pages are generated from the states present in the data. Brand pages are generated from brands named on listings.

## Parts link

Set `SEWING_PARTS_AFFILIATE_URL` to the Sewing Parts Online Awin tracking URL when one is available. If it is unset, the parts module links to `https://www.sewingpartsonline.com/` and says the affiliate link is not active.

Set `SITE_URL` to the public site address so sitemap and canonical URLs are absolute.

## Review submissions

The submit form writes to the `inquiries` table. It does not publish a listing automatically.
