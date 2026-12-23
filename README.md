# Animesh Basak's portfolio

The source of [animeshbasak14.netlify.app](https://animeshbasak14.netlify.app): research on safe reinforcement learning for self-driving cars, plus projects and writing.

![The site's share image: a CARLA lane change above the name Animesh Basak](src/app/opengraph-image.png)

Built with Next.js 14 (App Router), TypeScript, Tailwind CSS and React Three Fiber. Contact messages go out through Resend.

## Explore the town

Drive with WASD, the arrow keys or the on-screen controls. Enter opens a nearby building. Select a building or press M to pick a destination for an automatic drive. Escape closes the current panel or stops the car. With reduced motion enabled, selecting a destination takes you there instantly.

Use `/profile` for the scrolling portfolio. Share a specific stop with links such as `/#education`, `/#experience` or `/#projects`.

## Run it

```bash
git clone https://github.com/AnimeshBasak-14/portfolio.git
cd portfolio
npm install
cp .env.example .env.local
npm run dev
```

Then open http://localhost:3000.

| Variable | Needed | What it does |
| --- | --- | --- |
| `RESEND_API_KEY` | For email | Set at build time and runtime for the contact form. Without a key, visitors can reach Animesh through LinkedIn. |
| `CONTACT_TO_EMAIL` | No | Where messages are delivered. |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical address. Defaults to the Netlify site. |

## Change the content

Update education and experience in `src/data/timeline.ts`, credentials and repository links in `src/data/town.ts`, and the building panels in `src/components/town/Details.tsx`. Adding an entry to `projects.ts` or `articles.ts` creates its page, sitemap entry and structured data.

## How it is laid out

- `src/components/town` contains the Canvas 2D renderer, driving controls and destination list. The interface styles live in `src/app/town.css`.
- `src/app` holds the town, `/profile`, `/projects/[slug]`, `/writing/[slug]`, `/privacy` and the contact API.
- `src/components/site` holds the page sections.
- `src/components/canvas/DrivingScene.tsx` is the 3D road. It loads after the page, pauses when off screen, and falls back to a drawing without WebGL.
- `src/app/globals.css` holds the colour tokens. `.road` sections are black, `.paper` sections are white, and lane amber is the only accent.
- `next.config.mjs` sets the security headers. Anything loaded from a new domain has to be added to the content security policy there.

`POST /api/contact` validates with Zod, allows five messages per address every ten minutes, and has a honeypot field for bots.

## License

MIT, Animesh Basak
