# LizardMart Web

A polished e-commerce front end for the LizardMart brand. The experience is
built on the Next.js 16 App Router, streams product data from the server, and
keeps UI state predictable with Redux Toolkit slices for products, filters, and
cart interactions.

## Why this project

- **Realistic storefront flows** – browsing, filtering, and cart management
  mimic production shopping patterns.
- **Modern React stack** – React 19 + Next.js 16 server components with
  incremental static regeneration (`revalidate = 60`).
- **Typed global state** – Redux Toolkit slices plus typed hooks eliminate prop
  drilling and `any` usage.
- **UX resiliency** – route-level `loading.tsx` and `error.tsx` components
  provide instant feedback on slow or failing requests.

## Feature Checklist

- Product catalog fetched on the server in
  [src/app/(shop)/products/page.tsx](<src/app/(shop)/products/page.tsx>) and
  streamed to the client.
- Search + category + price filters stored centrally in `filterSlice` and
  surfaced through the [Filters component](src/components/product/Filters.tsx).
- Cart slice manages quantities, totals, and exposes `addItemToCart`,
  `removeItemFromCart`, and `clearItem` actions consumed by
  [CartItem](src/components/cart/CartItem.tsx).
- Shared navigation shell in [StoreProvider.tsx](src/app/StoreProvider.tsx)
  wires the Redux store into the App Router layout.
- CSS modules + Ant Design components ensure responsive spacing from mobile to
  desktop.

## Technology

| Layer     | Stack                                                                 |
| --------- | --------------------------------------------------------------------- |
| Framework | Next.js 16, React 19, App Router                                      |
| Styling   | Ant Design 5, CSS Modules                                             |
| State     | Redux Toolkit 2, React Redux 9, custom typed hooks                    |
| Data      | Server fetch to DummyJSON (`https://dummyjson.com/products`) with ISR |
| Tooling   | TypeScript 5, ESLint 9, Prisma client (ready for future persistence)  |

## Project Structure

```
src/
├─ app/
│  ├─ layout.tsx            # App shell + StoreProvider
│  ├─ StoreProvider.tsx     # Configures the Redux store per request
│  └─ (shop)/               # Route group for products + cart + boundaries
├─ components/
│  ├─ product/              # Filters + product cards
│  ├─ cart/                 # Cart list entries
│  └─ shared/               # Navbar and helpers
├─ lib/
│  ├─ api/                  # Product fetch helpers
│  ├─ features/             # Redux slices (cart, filter, product)
│  ├─ hooks.ts              # Typed hooks
│  └─ store.ts              # Store factory used in the provider
└─ public/                  # Static assets
```

## Local development

```bash
cd LizardMart-ui
npm install
npm run dev
# visit http://localhost:3000
```

Environment variables (optional but future-ready):

| Variable              | Purpose                                                                        | Default                 |
| --------------------- | ------------------------------------------------------------------------------ | ----------------------- |
| `NEXT_PUBLIC_API_URL` | Switch the product API from DummyJSON to a custom backend (e.g., the Nest API) | `https://dummyjson.com` |

## Scripts

| Command         | Description                                     |
| --------------- | ----------------------------------------------- |
| `npm run dev`   | Start Next.js in dev mode with hot reload       |
| `npm run build` | Create an optimized production build            |
| `npm start`     | Serve the production build (`.next/standalone`) |
| `npm run lint`  | Run ESLint using the Next.js config             |

## Testing status

The UI currently relies on manual QA flows. Add Playwright or React Testing
Library suites under `src/__tests__` before shipping to production.

## Deployment

1. `npm run build`
2. Deploy the output to Vercel or any Node-capable host (e.g., `npm start` on a
   server or Docker container).
3. Set the `NEXT_PUBLIC_API_URL` env var if you host your own API.

## Roadmap ideas

1. Connect to the LizardMart Nest API once expanded beyond the health check.
2. Replace DummyJSON with a Prisma-backed database via the included Prisma
   config.
3. Add authentication + order history pages.
4. Automate lint/test/preview builds with GitHub Actions.

## Contributing

1. Fork the repo once it is published to GitHub (e.g., `lizardmart-ui`).
2. Create a branch per feature (`feat/cart-empty-state`).
3. Run `npm run lint` before opening a PR.
4. Describe UI states and provide screenshots or recordings for visual changes.
