# Wave Group Website

Static site for wavegrouphq.com. Deploys directly on Vercel, no build step.

## Structure
- 11 HTML pages sharing `styles.css`
- `learn.html` + `learn.js` + `course.js`: the interactive course. All lesson and quiz content lives in `course.js`; progress is saved in each visitor's browser
- `assets/` logo, favicons, product previews
- `downloads/` free DCF and LBO templates (public, linked from the Learn page)
- `products-files/` the three paid workbooks. Excluded from the deploy by `.vercelignore`, so they are never public. Upload each one to your checkout provider as the file customers receive.
- `api/contact.js` contact form via Resend
- `vercel.json` redirects the removed Research and Media URLs

## Turn on checkout
1. Create a product in Stripe, Gumroad, or Lemon Squeezy for each workbook and upload the matching file from `products-files/`.
2. Paste each payment link into `products.js`. The button switches from "Request this workbook" to "Buy now" automatically.

## Deploy
Push to GitHub, import in Vercel, set `RESEND_API_KEY`, and update `FROM_ADDRESS` in `api/contact.js` once the domain is verified in Resend.
