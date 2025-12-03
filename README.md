# Hiking Store (Angular)

A single-page Angular storefront for hiking gear featuring a mock API, authentication flow, and protected routes for the cart and account pages.

## Features
- Product browsing with category filters, search, and detail views
- Mock API service for products plus login/register handling
- Auth + guest route guards for protected pages and redirect handling
- Cart management with quantity updates and subtotal calculations
- Modern standalone-component Angular 17 setup with SCSS styling

## Getting started
### Prerequisites
- Node.js 18+ and npm (check with `node -v` and `npm -v`)
- No global Angular CLI install is required; the project uses the local CLI via npm scripts.

### Steps
1. Install dependencies (from the project root)
   ```bash
   npm install
   ```
2. Start the development server (binds to 0.0.0.0 for containers/VMs)
   ```bash
   npm start
   ```
3. Open the app at http://localhost:4200/

To verify a production build locally:
```bash
npm run build
```

### Demo credentials
Use the seeded account or create your own:
- **Email:** demo@hiking.store
- **Password:** Adventure1!

## Scripts
- `npm start` - run dev server
- `npm run build` - production build output to `dist/`
- `npm test` - execute Karma unit tests
