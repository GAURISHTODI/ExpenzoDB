Expenzo 💸 — Expense Tracker using Next.js 15 (App Router), Prisma, MySQL, and Firebase Authentication.

## Getting Started

1) Environment variables

Create a `.env.local` with:

DATABASE_URL="mysql://gaurish:Iamgolu%400205@localhost:3306/expenzo_db"
NEXT_PUBLIC_FIREBASE_API_KEY="AIzaSyDfi8BRh_t7MakDDDOl0nfJxoKz3XQVRXo"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="expenzo-dbms.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="expenzo-dbms"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="expenzo-dbms.firebasestorage.app"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="711504722854"
NEXT_PUBLIC_FIREBASE_APP_ID="1:711504722854:web:359cc34d864dd03815ad67"

Optionally, for server-side token verification without ADC:
FIREBASE_SERVICE_ACCOUNT='{"project_id":"expenzo-dbms", ... }'

2) MySQL database

Run the SQL to create DB and user (if needed):

```bash
mysql -u root -p < scripts/create_db.sql
```

3) Prisma schema and seed

Set env for one-off commands in PowerShell:

```powershell
$env:DATABASE_URL="mysql://gaurish:Iamgolu%400205@localhost:3306/expenzo_db"
npx prisma generate
npx prisma db push
npm run db:seed
```

4) Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

API routes

- POST `/api/transactions` — Add transaction (Bearer Firebase ID token)
- GET `/api/transactions` — List transactions (supports `?categoryId=&from=&to=`)
- PUT `/api/transactions/:id` — Update
- DELETE `/api/transactions/:id` — Delete
- GET `/api/categories` — List categories
- POST `/api/auth/ensure-user` — Upsert user record on first login

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Credits

Built by Gaurish Todi (23BCI0262)

Check out the [ER Diagram](./ERD.md) for schema overview.
