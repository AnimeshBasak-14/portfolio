# Redesign, December 2026

## What changed
- New visual design: black road and white paper sections, Overpass type, a single
  amber accent, a 3D driving scene and a reward chart.
- Pages for each project and article, plus privacy and 404 pages.
- Contact form: keeps a draft, shows clear errors, and says when email is not set up.
- Video loads only when clicked, so no third-party requests happen before that.
- SEO: metadata, structured data, sitemap, robots, share image.
- Security headers, `.env.example`, updated README.
- Portrait photo re-saved at a smaller file size (same image and dimensions).
- Removed the old section components, custom cursor and loading screen.

## Checks
- Type check clean; production build passes.
- Home page JavaScript: 181 kB to 119 kB.
- No horizontal overflow or console errors; automated accessibility scan (axe)
  found no issues on 5 pages at desktop and phone widths.

## Not verified
- Real email delivery.
- A live Netlify deploy.

## Before deploying
- Set `RESEND_API_KEY` in the hosting settings, or the contact form will report
  that it is unavailable.
