# 🏥 Druvica — Healthcare Platform (MVP)

A full-featured, responsive React healthcare web app built as part of the 1-Week MVP Sprint.

## Pages (Dev A Scope)

| Page | Route | Description |
|------|-------|-------------|
| **Home** | `/` | Hero, features, featured products, CTA |
| **Medicine Store** | `/products` | Product catalog with search, filtering, sorting |
| **Cart & Checkout** | `/cart` | Cart management, checkout form, pharmacy selection |
| **Doctors** | `/doctors` | Doctor listing, appointment booking, date/time picker |
| **Login / Signup** | `/login` | Role-based auth (Patient / Doctor / Pharmacy / Admin) |
| **Admin Dashboard** | `/admin` | Orders, approvals, analytics (Admin role only) |

## Tech Stack

- **React 18** — Component-based UI
- **React Router v6** — Multi-page navigation
- **Context API** — Global cart + auth state
- **Pure CSS** — Responsive, no UI library dependency

## Quick Start

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## GitHub Upload

The `node_modules/` folder is excluded via `.gitignore`.  
Only source files are tracked — keeping the repo small and fast to clone.

```bash
git init
git add .
git commit -m "feat: Druvica MVP — Dev A frontend"
git remote add origin <your-repo-url>
git push -u origin main
```

## Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Role-based login (patient / doctor / pharmacy / admin)
- ✅ Product catalog with search + category filtering
- ✅ Add to cart, quantity management, checkout flow
- ✅ Doctor listing with specialty filter + appointment booking
- ✅ Date picker + time slot selection for consultations
- ✅ Admin dashboard with order table + approval management
- ✅ Toast notifications for all actions
- ✅ GitHub-optimized file size (no assets, no node_modules)
