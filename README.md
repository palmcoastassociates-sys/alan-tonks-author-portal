# Alan Tonks Author Portal

Modern, fully owned website for **The St. Kitts Connection** by Alan E. Tonks.

**Domain:** alantonksauthor.com (GoDaddy)  
**Goal:** Direct-control sales portal with Stripe + Lulu POD + Publuu flipbooks. No platform lock-in.

## Features (Starter)

- Hero with books-sold counter
- Multi-format selector (Hardcover, Paperback, eBook, Audiobook)
- Testimonials
- Storyboard / flipbook section (Publuu embed ready)
- Author bio
- Dark thriller aesthetic
- Stripe checkout placeholders
- Ready for Cloudflare Pages / Vercel / Netlify

## Tech Stack (Recommended)

- **Frontend:** Static HTML + Tailwind (CDN) — or migrate to Astro / Next.js later
- **Hosting:** Cloudflare Pages (free custom domain, Git integration)
- **Payments:** Stripe Checkout (serverless function)
- **Physical fulfillment:** Lulu Print API (no monthly fee)
- **Flipbooks:** Publuu ($7/mo Basic plan for embeds)
- **Digital delivery:** Secure signed URLs or Stripe-hosted files

## Deployment

1. Connect this repo to Cloudflare Pages
2. Point alantonksauthor.com nameservers or CNAME to Cloudflare
3. Add environment variables for Stripe and Lulu keys
4. Implement serverless function for checkout + POD webhook

## Next Steps

- [ ] Upload real book covers from Google Drive assets
- [ ] Create Stripe products/prices
- [ ] Implement Lulu Print API webhook
- [ ] Embed Publuu flipbook
- [ ] Add password-protected screenplay section
- [ ] Connect real books-sold counter (Stripe webhook → KV or simple JSON)

## Assets

Book covers and other assets live in the shared Google Drive folder “Alan Tonks POD Project”.

---
Built for full ownership and minimal ongoing cost.