# FlashlineTV website

Website for **FlashlineTV**: https://www.flashlinetv.shop/ (www is the canonical host).

- **Stack:** Next.js 16 (App Router) · React 19 · JavaScript/JSX only
- **Node:** ≥ 20.9

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run assets     # rebuild the logo, icons, favicon, share image and illustrations
```

## Where things live

| File | What it controls |
|---|---|
| `src/config/site.js` | Brand, domain, WhatsApp number, confirmed facts, prefilled WhatsApp messages, search-console verification codes |
| `src/config/pricing.js` | Every price (3/6/12 months × 1/2/3 screens), badges, reseller credit packages |
| `src/data/content.js` | Homepage sections, highlights, steps and the player screenshot carousel |
| `src/data/faq.js`, `help.js`, `guides.js`, `devices.js`, `legal.js` | FAQ, support centre, setup guides, device list and legal pages |
| `src/data/posts/*.js` | Blog articles (Markdown-style, parsed by `src/lib/article.js`) |
| `src/styles/tokens.css` → `fl.css` | Design tokens, base, components, sections and the FlashlineTV brand layer |

Values left as `null` in `facts` are unconfirmed and stay hidden. Only genuine, consented reviews go in `reviews`. Set `legalReviewed = true` in `src/data/legal.js` once the policies have been checked and the bracketed placeholders filled in.

The WhatsApp number is only used inside `wa.me` links and is never printed on the page.

## Deploy (Vercel)

In Vercel → Settings → Domains: `www.flashlinetv.shop` → Production, and `flashlinetv.shop` → 308 redirect to `www.flashlinetv.shop`.
