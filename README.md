# Admin Dashboard UI Design

A modern ecommerce admin dashboard built with React, Vite, Tailwind CSS, React Router, Recharts, and Lucide icons. The interface includes a responsive light theme, collapsible sidebar navigation, analytics-style dashboard cards, order management tables, inventory tracking, payment records, and invoice management.

This project started from a Figma dashboard concept and has been implemented as a usable frontend application.

Original design reference: https://www.figma.com/design/R5wooUa2FPtNgtxdKQaXS4/Admin-Dashboard-UI-Design

## Features

- Responsive dashboard layout with collapsed and expanded sidebar states
- Overview page with revenue, order status, sales category, customer, and KPI widgets
- Order list page with summary cards, filters, actions, and status table
- Products page with searchable catalog table and category filters
- Inventory page with stock metrics, progress indicators, and warehouse table
- Payments page with payment summaries and transaction table
- Invoices page with invoice metrics, reminders, and invoice status table
- Analytics page with pie, bar, and line charts
- Placeholder pages for customers, promotions, reviews, and settings
- Consistent light dashboard theme with soft borders, white cards, and muted admin UI colors

## Tech Stack

- React 18
- Vite 6
- React Router 7
- Tailwind CSS 4
- Recharts
- Lucide React
- Radix UI and shadcn-style UI primitives

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

After starting the dev server, open the local URL printed by Vite, usually:

```text
http://localhost:5173/
```

## App Routes

The main routes are defined in `src/app/routes.tsx`.

| Route | Page |
| --- | --- |
| `/` | Dashboard overview |
| `/orders` | Order list |
| `/products` | Product catalog |
| `/customers` | Customers |
| `/inventory` | Inventory |
| `/payments` | Payments |
| `/invoices` | Invoices |
| `/analytics` | Analytics |
| `/promotions` | Promotions |
| `/reviews` | Reviews |
| `/settings` | Settings |

## Project Structure

```text
src/
  app/
    App.tsx
    routes.tsx
    components/
      DashboardLayout.tsx
      pages/
        DashboardOverview.tsx
        Orders.tsx
        Products.tsx
        Inventory.tsx
        Payments.tsx
        Invoices.tsx
        Analytics.tsx
        ...
      ui/
        shadcn-style reusable UI primitives
  styles/
    index.css
    tailwind.css
    theme.css
    fonts.css
```

## Customization Notes

- Sidebar navigation lives in `src/app/components/DashboardLayout.tsx`.
- Page-level mock data is currently stored inside each page component.
- Charts use Recharts and can be updated by changing the local data arrays.
- Global design tokens and Tailwind imports live in `src/styles/`.
- The current theme uses light cards, soft borders, charcoal primary buttons, and status colors shared across pages.

## Production

Run:

```bash
npm run build
```

The compiled output is generated in `dist/`.
# samsung-accessories-admindashboard-UI-UX
