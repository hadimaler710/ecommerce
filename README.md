# ShopHub - Full-Stack E-Commerce Platform

A complete e-commerce website built with Next.js 14, featuring a modern UI, full authentication, shopping cart, checkout, order management, and an admin dashboard.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite (via Prisma ORM + better-sqlite3)
- **Authentication**: NextAuth.js (JWT)
- **State Management**: Zustand (cart)
- **Icons**: Lucide React

## Features

### Customer-Facing
- Product catalog with search, filtering, sorting, and pagination
- Product detail pages with image gallery and reviews
- Category browsing
- Shopping cart with quantity management
- Checkout with shipping information
- Order history and order detail pages
- User registration and login

### Admin Dashboard
- Dashboard with revenue, orders, products, and users stats
- Product management (create, edit, deactivate)
- Order management with status updates (Pending, Processing, Shipped, Delivered, Cancelled)
- User management overview

### Technical
- Responsive design (mobile, tablet, desktop)
- Server-side rendering for SEO
- Client-side state management for cart
- JWT-based authentication
- RESTful API routes
- Database seeded with demo data

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd ecommerce

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Generate Prisma client
npx prisma generate

# Create database and run migrations
npx prisma db push

# Seed the database with demo data
npm run db:seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Demo Accounts

| Role  | Email              | Password |
|-------|--------------------|----------|
| Admin | admin@shophub.com  | admin123 |
| User  | user@shophub.com   | user123  |

## Available Scripts

| Command           | Description                     |
|-------------------|---------------------------------|
| `npm run dev`     | Start development server        |
| `npm run build`   | Build for production            |
| `npm run start`   | Start production server         |
| `npm run lint`    | Run ESLint                      |
| `npm run db:seed` | Seed database with demo data    |
| `npm run db:studio` | Open Prisma Studio            |

## Project Structure

```
src/
  app/
    api/           # API routes (auth, products, orders, admin)
    admin/         # Admin dashboard pages
    cart/          # Shopping cart page
    categories/    # Categories listing
    checkout/      # Checkout page
    login/         # Login page
    register/      # Registration page
    orders/        # Order history & detail
    products/      # Product listing & detail
  components/      # Shared UI components
  lib/             # Utilities (prisma, auth, utils)
  store/           # Zustand store (cart)
  types/           # TypeScript type declarations
prisma/
  schema.prisma    # Database schema
  seed.ts          # Database seed script
```
