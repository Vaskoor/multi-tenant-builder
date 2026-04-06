# Multi-Tenant Builder

A site builder where each tenant gets a hosted storefront: pages, products,
orders, invoices, payments, contact forms, analytics and NextAuth-based
accounts, all rendered under a `[tenant]` route.

## Platform

- Next.js App Router with a dynamic `[tenant]` SiteRenderer
- API surface: tenant config, pages, products, orders, invoices, payments,
  contact, analytics, features
- Dashboard with builder, products, orders, pages, settings, templates

## Theming (this release)

- **Theme registry** (`lib/themes.ts`) — four Nepali-flavored themes
  (Durbar, Newa Courtyard, Himali, Momo Night) with color tokens, font
  stacks and radius scales compiled to CSS variables
- Repository hygiene: stale `.bak` editor artifacts removed from app
  directories

## Running

```bash
npm install
npm run db:push
npm run dev
```

## License

MIT — see [LICENSE](LICENSE).
