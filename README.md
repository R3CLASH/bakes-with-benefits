# Bakes with Benefits

Website for Bakes with Benefits — filled cupcakes in Colombo. Built with Next.js (App Router) by Do Less Studios.

## Features
- Menu of 8 filled cupcakes, counter extras (Messed Cup, milkshake, brownie)
- Build-your-own box (4, 6 or 12) with live box preview
- Order cart saved in the browser, checkout details form, order message to copy into Instagram DM (or WhatsApp if a number is set)
- SEO: metadata, Open Graph image, Bakery JSON-LD, sitemap and robots

## Edit before launch
- Prices: `lib/data.ts` (`CUPCAKE_PRICE`, `BOX_SIZES`, `EXTRAS`, `BROWNIE`) — currently sample prices
- Environment variables (Railway → Variables):
  - `NEXT_PUBLIC_SITE_URL` — the live domain, e.g. `https://bakeswithbenefits.lk`
  - `NEXT_PUBLIC_WHATSAPP` — optional, e.g. `94771234567` (shows the WhatsApp button)

## Run locally
```bash
npm install
npm run dev
```

## Deploy (Railway)
Railway detects Next.js automatically: build `npm run build`, start `npm start` (binds to `$PORT`).
