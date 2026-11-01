# Portfolio

Anshika Rai's personal site, designed as a clothbound book: burgundy boards, wine endpapers and a few ivory leaves. A Show the work switch reveals the sources and caveats behind each claim.

## Run it

Requires Node.js.

```bash
npm install
npm run dev
```

The site runs at http://localhost:3100. `npm run build` writes static files to `out/`, and `npm run typecheck` checks the types.

## Update the content

Words and links live in `content/`, separate from the layout in `src/`. To add a project, add an entry to `content/projects.ts`. Its case study page is built automatically.

Anything not yet supplied is written as `{ pending: "what's needed" }` and shows on the page in brackets. Search for `pending:` in `content/` to see what's left before launch.

## Add your photos

The Painting and Traveling photos are set in `content/community.ts`. Put each file in `public/images/`, then replace `image: null` with the details shown in the comment there. Until then, the page shows a designed empty plate.

## Motion

All animation lives in `src/lib/motion.ts` and runs after the page is complete. With reduced motion turned on, GSAP and Lenis are never downloaded. Page transitions use the browser's View Transitions, set in `src/app/globals.css`.
