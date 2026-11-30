<div align="center">

<img src="docs/readme/hero.svg" alt="Astro — a Vedic astrology platform built with Next.js, Express and MongoDB" width="100%">

<br>

**A Vedic astrology platform in two apps — a Next.js 15 frontend and an Express 5 API on MongoDB Atlas.**<br>
Consult astrologers, join live sessions, run AI readings and calculators, shop AstroShop, top up a wallet and earn Karma points.

[What's inside](#whats-inside) · [Architecture](#architecture) · [Quick start](#quick-start) · [API](#api-surface) · [Layout](#layout) · [Verification](#verification)

<img src="docs/readme/checks.svg" alt="22 AI tool pages, 16 REST endpoints, two apps in one workspace" width="100%">

</div>

<img src="docs/readme/divider.svg" alt="" width="100%">

<a name="whats-inside"></a>
<img src="docs/readme/h-features.svg" alt="01 · What's inside — six modules in one browser tab" width="100%">

<img src="docs/readme/features.svg" alt="Six modules: AI tools, chat, AstroShop, live sessions, wallet and Karma rewards" width="100%">

<details>
<summary><b>Full feature list</b></summary>

<br>

| | Module | What it does |
|:-:|---|---|
| 🔮 | **AI tools** | 22 readings and calculators — kundli, matching, horoscope, numerology, palm reading and more — each result saved to your interaction history |
| 💬 | **Chat** | Minute-based conversations with astrologers, with the session length derived from the price |
| 🛍️ | **AstroShop** | Gemstones, yantras, rudraksha and bracelets; browse by category and purpose, view a product page, add to cart and check out |
| 📡 | **Live sessions** | Live and upcoming streams from astrologers, ordered by status and start time |
| 💰 | **Wallet** | Razorpay top-ups, created and verified on the server; each payment credits the wallet exactly once |
| 🪙 | **Karma** | Points earned from activity, with a full transaction history and a redemption list |
| 👤 | **Accounts** | Register, log in, cookie sessions, protected routes and a profile page |

</details>

<img src="docs/readme/divider.svg" alt="" width="100%">

<a name="architecture"></a>
<img src="docs/readme/h-architecture.svg" alt="02 · Architecture — a Next.js frontend, an Express API and MongoDB Atlas" width="100%">

<img src="docs/readme/architecture.svg" alt="The browser talks to the Next.js frontend, which calls the Express API, which stores data in MongoDB Atlas" width="100%">

Server components fetch through typed helpers in `astro-frontend/src/lib/queries.ts`; the API answers with JSON from Mongoose models. The frontend has no database driver and no server secrets.

<details>
<summary><b>How the two apps fit together</b></summary>

<br>

| Concern | Lives in | Notes |
|---|---|---|
| UI, layouts, AI flows | `astro-frontend/` | Next.js 15 App Router, Tailwind, shadcn/ui, Genkit |
| Catalog reads | `astro-backend/routes/astrologers.ts`, `products.ts`, `live-sessions.ts` | Public JSON endpoints |
| User data | `astro-backend/routes/karma.ts`, `wallet.ts`, `shop.ts` | JWT-protected |
| Auth | `astro-backend/controllers/authController.ts` | bcrypt hashes, signed JWTs, httpOnly cookie set by the frontend |
| Payments | `astro-backend/controllers/walletController.ts`, `shopController.ts` | Server-side order creation, idempotent verification |
| Per-minute metrics | `astro-backend/jobs/minuteSnapshot.ts` | One document per minute, readable at `/api/status` |

</details>

<img src="docs/readme/divider.svg" alt="" width="100%">

<a name="quick-start"></a>
<img src="docs/readme/h-quickstart.svg" alt="03 · Quick start — from a fresh clone to the first page" width="100%">

<img src="docs/readme/quickstart.svg" alt="Terminal: npm install, copy both env files, seed, run the API, run the UI" width="100%">

> Requirements: **Node.js 20+** and a **MongoDB deployment** — a free Atlas cluster or a local instance.

```bash
npm install                                   # both workspaces
cp astro-backend/.env.example  astro-backend/.env
cp astro-frontend/.env.example astro-frontend/.env
npm run seed                                  # demo catalogue, users and karma history
npm run backend                               # API  → http://localhost:5000
npm run dev                                   # UI   → http://localhost:3000
```

<details>
<summary><b>Environment variables</b></summary>

<br>

**`astro-backend/.env`**

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB connection string, including the `astro` database |
| `JWT_SECRET` | Signing secret for auth tokens |
| `PORT` | API port, defaults to `5000` |
| `RAZORPAY_KEY_ID` / `RAZORPAY_SECRET` | Razorpay server credentials |

**`astro-frontend/.env`**

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_URL` | API base URL, e.g. `http://localhost:5000/api` |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Razorpay checkout public key |
| `OPENAI_API_KEY` | Key for the Genkit OpenAI plugin |

If Node cannot resolve Atlas SRV records, use the direct host list from *Atlas → Connect → Drivers* as the `MONGODB_URI`.

</details>

<details>
<summary><b>Demo logins after seeding</b></summary>

<br>

| Role | Email | Password |
|---|---|---|
| User | `demo@astro.app` | `password123` |
| Admin | `admin@astro.app` | `admin123` |

</details>

<img src="docs/readme/divider.svg" alt="" width="100%">

<a name="api-surface"></a>
<img src="docs/readme/h-api.svg" alt="04 · API surface — public catalog reads, protected wallet and shop writes" width="100%">

| Method | Endpoint | Auth | Description |
| :---: | --- | :---: | --- |
| `POST` | `/api/auth/register` | — | Create an account |
| `POST` | `/api/auth/login` | — | Sign in and receive a JWT |
| `GET` | `/api/auth/me` | 🔒 | Current user |
| `GET` | `/api/astrologers` · `/api/astrologers/:id` | — | Astrologer catalog |
| `GET` | `/api/products` · `/api/products/:id` | — | AstroShop catalog |
| `GET` | `/api/live-sessions` | — | Live and upcoming sessions |
| `GET` | `/api/karma` | 🔒 | The signed-in user's karma history |
| `POST` | `/api/wallet/create-order` | 🔒 | Start a wallet top-up |
| `POST` | `/api/wallet/verify-payment` | 🔒 | Verify and credit, exactly once |
| `POST` | `/api/shop/create-order` | 🔒 | Start a shop checkout |
| `POST` | `/api/shop/verify-payment` | 🔒 | Verify and record the order |
| `POST` · `GET` | `/api/ai` | 🔒 | Log or read AI tool interactions |
| `GET` | `/api/status?limit=60` | — | Latest per-minute database snapshots |

<img src="docs/readme/divider.svg" alt="" width="100%">

<a name="layout"></a>
<img src="docs/readme/h-layout.svg" alt="05 · Layout — where every file lives" width="100%">

```text
astro/
├── package.json              npm workspaces + root scripts
├── docs/readme/              the pictures on this page + build.mjs
├── astro-frontend/           Next.js app
│   ├── src/app/              pages: astrologers, astro-shop, live-sessions,
│   │                         chat, wallet, karma-points, tools/*
│   ├── src/ai/               Genkit setup and flows
│   ├── src/lib/queries.ts    typed API client used by server components
│   ├── src/middleware.ts     cookie-based route protection
│   └── .env                  public API URL, public Razorpay key, OpenAI key
└── astro-backend/            Express API
    ├── server.ts             entry point and route mounting
    ├── routes/               auth, ai, wallet, shop, status,
    │                         astrologers, products, live-sessions, karma
    ├── controllers/          request handlers
    ├── models/               Mongoose schemas
    ├── jobs/                 per-minute snapshot writer
    ├── scripts/seed.ts       demo data seeder
    ├── seed-data.ts          demo catalogue
    └── .env                  MongoDB URI, JWT secret, Razorpay secret
```

The pictures are plain SVG generated by `node docs/readme/build.mjs`. They follow dark mode and respect *reduce motion*.

<img src="docs/readme/divider.svg" alt="" width="100%">

<a name="verification"></a>
<img src="docs/readme/h-checks.svg" alt="06 · Verification — what was actually run" width="100%">

| Command | What it proves | Result |
|---|---|---|
| `npm run typecheck` | TypeScript strict for both apps | ✅ clean |
| `npm run build` | production build of the frontend | ✅ succeeds |
| live API check | every new catalog endpoint, plus auth and karma, against an in-memory MongoDB | ✅ 200 / 400 / 401 as expected |
| `npm run seed` | writes the demo catalogue and users | ⚠️ needs the Atlas allowlist |

<details>
<summary><b>Known limitation</b></summary>

<br>

This machine cannot reach the Atlas cluster yet: the handshake fails with `SSL alert number 80` until its public IP is added under *Atlas → Network Access*. The API and seed script are ready and verified against a local replica; re-running `npm run seed` after the allowlist change is all that remains.

</details>

<img src="docs/readme/divider.svg" alt="" width="100%">

<img src="docs/readme/footer.svg" alt="Built with Next.js, Express and MongoDB" width="100%">
