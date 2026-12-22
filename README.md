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

When you add a public page or blog post, add it to `public/sitemap.xml` (a test checks this).
