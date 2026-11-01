# Portfolio

Anshika Rai's personal site. It reads like a manuscript under review: a clean text, with a Show the work switch that reveals the sources and caveats in the margin.

## Run it

Requires Node.js.

```bash
npm install
npm run dev
```

The site runs at http://localhost:3100. `npm run build` writes static files to `out/`, and `npm run typecheck` checks the types.

## Update the content

Words and links live in `content/`, separate from the layout in `src/`.

Anything not yet supplied is written as `{ pending: "what's needed" }` and shows on the page in brackets. Search for `pending:` in `content/` and `src/components/home/` to see what's left before launch.
