# Stripe Checkout + Lulu Print API Skeleton
# Deploy as a Cloudflare Worker or Vercel serverless function

import { Stripe } from 'stripe';

export async function onRequestPost(context) {
  const { request, env } = context;
  const stripe = new Stripe(env.STRIPE_SECRET_KEY);
  const url = new URL(request.url);
  const format = url.searchParams.get('format') || 'paperback';

  const priceMap = {
    hardcover: env.STRIPE_PRICE_HARDCOVER,
    paperback: env.STRIPE_PRICE_PAPERBACK,
    ebook: env.STRIPE_PRICE_EBOOK,
    audiobook: env.STRIPE_PRICE_AUDIOBOOK,
  };

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{ price: priceMap[format], quantity: 1 }],
    success_url: `${env.SITE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${env.SITE_URL}/#order`,
    metadata: { format, book: 'st-kitts-connection' },
  });

  return Response.redirect(session.url, 303);
}

// Webhook handler (separate endpoint)
// On checkout.session.completed:
// - If physical format → call Lulu Print API with shipping address from session
// - If digital → generate signed download URL and email it
// - Increment books-sold counter in Cloudflare KV

/*
Example Lulu Print Job payload (after successful payment):
POST https://api.lulu.com/print-jobs/
Authorization: Bearer <token from Lulu OIDC>

{
  "external_id": "order-123",
  "shipping_address": { ... from Stripe session },
  "line_items": [{
    "pod_package_id": "0600X0900.BW.STD.PB.060UW444.MXX",  // example paperback
    "quantity": 1,
    "interior": { "source_url": "https://.../interior.pdf" },
    "cover": { "source_url": "https://.../cover.pdf" }
  }]
}
*/