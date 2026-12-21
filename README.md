# PayFlow – Smart Digital Wallet

A modern, fully interactive digital wallet and payments web application built with the latest technologies.

## Features

- **Dashboard** – Balance overview, quick actions, recent activity, spending stats
- **Send Money** – Send to contacts or any UPI/name with notes, balance checks
- **Request Money** – Create payment requests
- **Transactions** – Full history with search + filters (All / Send / Receive / Payment / Request / Pending)
- **Cards** – View physical & virtual cards, freeze/unfreeze
- **Analytics** – Monthly spending bars + category breakdown
- **Settings** – Profile and preference sections
- **Persistent state** – Transactions and balance saved in localStorage
- **Responsive** – Works on mobile and desktop with collapsible sidebar
- **Dark mode** ready (system preference)

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- Client-side state with React Context + localStorage

## Getting Started

```bash
cd payment-wallet
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                  # Routes (App Router)
│   ├── page.tsx          # Dashboard
│   ├── transactions/
│   ├── cards/
│   ├── analytics/
│   ├── send/
│   ├── request/
│   └── settings/
├── components/           # UI components
├── lib/                  # Utils, mock data, store
└── types/                # TypeScript types
```

## Notes

- All money actions are simulated (no real payments).
- Data persists in the browser via localStorage.
- Designed as a realistic frontend prototype for a fintech / payments product.
