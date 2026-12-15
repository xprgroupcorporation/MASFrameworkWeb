# MAS Framework website

Same stack and theme as the XPR site: Next.js, Tailwind, Framer Motion, static export.
The page is at `/mas`. `/` shows the same page. Research is at `/mas/research`.

```bash
npm install
npm run dev
```

Build and deploy to Cloudflare Workers (stop `npm run dev` first):

```bash
npm run build
npx wrangler deploy
```

- Text in both languages and all links: `src/content.ts`
- Version numbers and research figures: `versions` and `research` in `src/content.ts`
- Pictures: `public/mas/`
