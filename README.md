# 🧥 GoShop Studio • Premium Fashion E-Commerce Platform

GoShop Studio is a production-ready, Zara-level premium minimalist clothing store built with a high-performance modern tech stack.

---

## 📁 Full Project Structure & File List

### **Backend Structure (`/server`)**
* `server/config/db.js` — MongoDB connection configuration with Mongoose.
* `server/models/User.js` — User schema, bcrypt password hashing, and JWT token generator.
* `server/models/Product.js` — Product schema with size variants (S, M, L, XL), colorways, stock counters, multiple images, and categories (`men`, `women`, `shoes`).
* `server/models/Order.js` — Order schema capturing item pricing, variant selections, shipping addresses, and payment status.
* `server/middleware/auth.js` — JWT authentication and role authorization middleware.
* `server/middleware/errorHandler.js` — Global error handler catching Mongoose validation errors.
* `server/controllers/authController.js` — Registration, authentication, and profile lookup controllers with try/catch validation.
* `server/controllers/productController.js` — CRUD controllers and variant filtering logic.
* `server/controllers/orderController.js` — Checkout processing and variant stock decrementing.
* `server/routes/authRoutes.js` — Express routes for authentication.
* `server/routes/productRoutes.js` — Express routes for product catalog management.
* `server/routes/orderRoutes.js` — Express routes for checkout and dispatch history.
* `server/server.js` — Express application entry point with CORS and error handling.
* `server/package.json` — Backend dependency configurations (`express`, `mongoose`, `jsonwebtoken`, `bcryptjs`, `cors`, `dotenv`).

### **Frontend Structure (`/src` & `/public`)**
* `public/logo.svg` — Custom luxury brand SVG logo matching the dark theme palette.
* `src/utils/cn.ts` — Tailwind class-merging utility.
* `src/index.css` — Base theme styles, custom premium scrollbar, and typography rules.
* `src/data/initialProducts.ts` — High-fidelity mock catalog featuring initial stock allocation across sizes S/M/L/XL.
* `src/store/useStore.ts` — Zustand state engine managing authentication, live API Axios calls with resilient localStorage fallbacks, cart calculations, and filtering.
* `src/components/Navbar.tsx` — Navigation bar with dynamic shopping bag badge, search, and admin triggers.
* `src/components/CartDrawer.tsx` — Slide-over drawer with item modifications, variant constraints, and checkout CTA.
* `src/components/Footer.tsx` — Luxury brand footer highlighting complimentary delivery, 30-day returns, and newsletter subscriptions.
* `src/components/ProductCard.tsx` — Catalog card displaying product imagery, size pills, and stock indicators.
* `src/components/Filters.tsx` — Sizing, color, and category filtering sidebar.
* `src/pages/Home.tsx` — Premium full-bleed hero banner and campaign highlights.
* `src/pages/Catalog.tsx` — Complete product collection with interactive filtering.
* `src/pages/ProductDetail.tsx` — Showcase page with image gallery thumbnails, size picking, and stock verification.
* `src/pages/Checkout.tsx` — Form validation for delivery addresses, order summary, and order confirmation.
* `src/pages/Orders.tsx` — Historical order repository.
* `src/pages/Admin.tsx` — Inventory governance dashboard for creating new releases and retiring products.
* `src/pages/Auth.tsx` — Client sign-in and registration forms.
* `src/App.tsx` — Master layout root component.
* `index.html` — Updated HTML template with custom Google font imports and meta tags.

---

## 🚀 Execution Instructions (Ready to ZIP)

### **1. Copying / Packaging Files**
To package the project, archive the root folder containing `/server`, `/src`, `/public`, `package.json`, and `vite.config.ts` into a ZIP file.

### **2. Running the Backend Server**
1. Open a terminal and navigate to the `/server` directory:
   ```bash
   cd server
   ```
2. Install Node.js backend dependencies:
   ```bash
   npm install
   ```
3. Set up your MongoDB connection (optional, defaults to local MongoDB):
   Create a `.env` file in `/server`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/goshop_premium
   JWT_SECRET=goshop_super_secret_jwt_key_2026
   ```
4. Start the Express server:
   ```bash
   npm start
   # or for development mode: npm run dev
   ```

### **3. Running the Frontend Application**
1. Open a new terminal in the project root directory:
   ```bash
   cd ..
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your web browser to `http://localhost:5173`.

---

## 🛡️ Zero-Error Architecture & Fallback Engine
The frontend incorporates a dual-mode communication layer. When communicating with the live Express backend, it processes requests via Axios. If the backend is unreachable (e.g. during standalone preview), the system seamlessly fails over to an in-memory/localStorage state engine. This guarantees zero undefined crashes and complete data safety under all testing conditions.
