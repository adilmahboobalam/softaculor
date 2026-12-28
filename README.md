# Softaculor

Website and Partner Portal for [Softaculor](https://softaculor.com), a digital agency in Lahore, Pakistan.

- Public site: services, portfolio, blog, contact and legal pages (server-rendered)
- Partner Portal (`/partner`): project referrals, commissions and withdrawals
- Admin area (`/admin`): partners, projects, payouts, settings and audit logs

Built with TanStack Start, React, Tailwind CSS and Supabase.

## Development

Requires Node.js and npm.

```sh
npm install
cp .env.example .env
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server on port 8080 |
| `npm run build` | Production build |
| `npm test` | Tests |
| `npm run lint` | Lint |
| `npm run seo` | Check the live site's SEO and write `seo-report.md` |
| `npm run seo -- --url http://localhost:8080` | Check a local server instead |
| `npm run seo -- --ai` | Also ask a small local model for better titles and descriptions |

The `--ai` option needs [Ollama](https://ollama.com) running with the model from `SEO_MODEL`
(default `llama3.2:3b`). It only suggests wording; it never edits the site.

When you add a public page or blog post, add it to `public/sitemap.xml` (a test checks this).

## Website assistant

A chat button on the public pages. It answers questions from the services and FAQs in
`src/lib/site.ts` and turns a chat into an enquiry, which the visitor checks before it is sent.
Prices, promises and outside links are blocked in `src/server/assistant.ts`.

It is off unless `VITE_ASSISTANT_ENABLED=true` when the site is built. It also needs
`ASSISTANT_API_URL`, `ASSISTANT_MODEL` and, for a hosted service, `ASSISTANT_API_KEY`.
Never put the key in a `VITE_` setting: those are visible to visitors. Set a spending limit
at the model service, because the site's own limit is counted per server instance.
