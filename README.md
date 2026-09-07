# PayNova — VTU & Digital Wallet Platform

A fintech-style platform for buying airtime and data, and funding a digital wallet.

## Stack

- **Frontend:** React (Vite), Tailwind CSS, React Router DOM, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Auth:** JWT + bcrypt password hashing

## Project structure

```
vtu-platform/
├── client/                # React frontend
│   ├── src/
│   │   ├── api/           # Centralized Axios instance + per-resource API modules
│   │   ├── components/    # Reusable UI (Navbar, WalletCard, TransactionRow, etc.)
│   │   ├── context/       # AuthContext (global auth state)
│   │   ├── pages/         # Route-level pages — all fully built, no placeholders left
│   │   ├── routes/        # ProtectedRoute wrapper
│   │   └── index.css      # Tailwind entry + shared component classes
│   └── ...
└── server/                 # Express backend
    ├── config/db.js         # Mongoose connection (resilient: retry-friendly, graceful shutdown)
    ├── controllers/         # Route handlers — auth, wallet, airtime, data, transactions, users
    ├── middleware/           # authMiddleware, errorHandler, validate
    ├── models/               # User, Transaction, DataPlan schemas + indexes
    ├── routes/               # REST endpoints, mounted in app.js
    ├── services/              # External integration layer (airtime/data/payment) — sandboxed for now
    ├── utils/                 # generateToken, generateReference, apiResponse, formatTransaction
    ├── app.js                 # Express app + security/API middleware wiring
    └── server.js               # Entry point: connects DB, starts server, handles graceful shutdown
```

## Status: Phases 1–9 complete

What's working right now:

- **Full folder structure** for both frontend and backend, matching the target architecture.
- **Landing page**: navbar, hero (with a "digital scratch card" illustration), a receipt-style
  services list, features, a numbered how-it-works sequence, a security section, a closing CTA,
  and a footer. Visual identity: navy/gold/paper palette, Space Grotesk + Inter type pairing,
  perforated ticket-stub dividers instead of generic card-grid shadows.
- **Auth**, end-to-end: register, login, `/api/auth/me`, forgot password, and reset password
  (hashed, time-limited reset token). Bcrypt hashing, JWT issuance, server-side validation via
  `express-validator` on every route.
- **Dashboard**: dark sidebar (desktop) / slide-in drawer (mobile), live wallet balance, a
  quick-services grid, and a recent-transactions panel with loading/empty states.
- **Wallet**: fund-wallet flow with a sandboxed payment service layer, atomic balance credit,
  quick-amount chips, and a recent-deposits list.
- **Airtime purchase**: network selection, phone/amount validation, a review-then-confirm step,
  and a funds-first atomic debit so two concurrent purchases can never double-spend the same
  balance.
- **Data purchase**: dynamic plan loading per network from the database (`DataPlan` model),
  same review-then-confirm and atomic-debit pattern as airtime.
- **Transaction history**: searchable (reference/phone/provider), filterable by type and status,
  paginated list, plus a full transaction detail page.
- **Profile**: view/update name, email, phone (with uniqueness checks), and change password
  (current-password verification, re-hash on save).
- **Express API**: every route from the original spec is implemented (no scaffolds left) —
  `helmet`, `cors`, `compression`, request-size limits, `express-mongo-sanitize` (NoSQL
  operator-injection protection), `hpp` (parameter-pollution protection), a global API rate
  limiter plus a stricter one on `/api/auth`, a centralized error handler (including malformed
  JSON bodies), and graceful shutdown on `SIGTERM`/`SIGINT`.
- **MongoDB/Mongoose**: `strictQuery` enabled, `autoIndex` disabled in production, connection
  event logging (error/disconnected/reconnected), a fail-fast `serverSelectionTimeoutMS`,
  graceful `disconnectDB()` on shutdown, and indexes tuned to the queries the app actually runs
  (`{user, type, createdAt}` / `{user, status, createdAt}` for transaction filters, a unique
  index on `DataPlan.providerCode`). Wallet credit/debit are atomic single-document `$inc`
  operations — no read-then-write race condition, no need for multi-document transactions.

Not yet wired to anything real (by design — see the spec): payment gateway (Paystack/
Flutterwave) and VTU provider calls are still sandboxed mock responses behind
`services/paymentService.js`, `services/airtimeService.js`, and `services/dataService.js`.

## Getting started

### 1. Backend

```bash
cd server
cp .env.example .env      # then fill in MONGO_URI and JWT_SECRET at minimum
npm install
npm run seed:plans         # optional: upserts the default data-plan catalog
npm run dev                 # starts on http://localhost:5000
```

### 2. Frontend

```bash
cd client
cp .env.example .env
npm install
npm run dev                # starts on http://localhost:5173, proxies /api to :5000
```

With both running, every page in the app — landing, auth, dashboard, wallet, airtime, data,
transactions, profile — is fully functional end-to-end against the real backend.

## Remaining phases (per the original spec)

| Phase | Scope |
|---|---|
| 10 | Auth/security hardening pass (review, not a rebuild — most of it landed in Phases 8–9) |
| 11 | Real payment gateway integration (Paystack/Flutterwave) |
| 12 | Real VTU provider integration |
| 13 | Testing, error handling polish, deployment |

Say which phase to build next and it'll be implemented with full code, not placeholders.
# VTU_MOPAY
