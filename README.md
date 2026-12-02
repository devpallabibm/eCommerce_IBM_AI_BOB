# 📚 BookHaven — Production-Ready eCommerce Bookstore Front-End

A modern, responsive, mobile-first front-end for an eCommerce Bookstore built with **React**, **TypeScript**, **Tailwind CSS**, **React Router**, and **Axios**.

---

## 🌟 Overview & Key Features

### 1. Global Layout & Navigation
- **Responsive Sticky Header**: Compact promotion micro-bar, brand logo, live search bar, Wishlist counter, Shopping Bag drawer trigger, and user profile authentication dropdown.
- **Instant Search with Live Dropdown**: Debounced real-time query search across titles, authors, categories, descriptions, and ISBNs.
- **Slide-Over Drawers**:
  - **Mobile Menu Drawer**: Responsive navigation on small screens with quick links, account status, and genre browsing.
  - **Quick Cart Drawer**: 1-click view of cart items, quantity modifier, subtotal, and free shipping tracker without leaving the current page.
- **Footer**: Brand story, quick links, customer care, trust guarantees, newsletter dispatch, and payment method badges.

### 2. Home Page
- **Hero Banner**: Atmospheric dark-mode aesthetic with custom background ambient glows, featured novel spotlight, and trust badges (Free Delivery, Authentic Prints, 30-Day Returns).
- **Categories Grid**: Category cards with custom icons, descriptions, book counts, and hover accents.
- **Curated Selections**: Tabbed showcase (*Editor's Picks*, *Top Bestsellers*, *New Releases*).
- **Promotional Offer Banner**: 1-click promo code copy tool with active discounts.
- **Bestsellers Carousel**: Smooth touch-friendly horizontal scroll track with pagination controls.
- **Community Testimonials & Newsletter Signup**: Customer review quotes and instant email subscription.

### 3. Books Listing & Filter Page
- **Filter Sidebar & Mobile Drawer**:
  - Filter by Genre/Category (multi-select checkboxes)
  - Filter by In-Stock availability
  - Max Price slider ($10 to $80)
  - Minimum Rating filter (4★, 3★, 2★, All)
  - Format filters (Hardcover, Paperback, E-Book)
- **Active Filter Badges**: Dynamic chips with 1-click removal and "Clear all" button.
- **Sorting Options**: Featured, Bestsellers, Price (Low-to-High & High-to-Low), Highest Rated, Newest Arrivals, Alphabetical (A-Z).
- **View Toggle**: Switch between responsive Grid View and List View.
- **Pagination**: Numbered pagination controls.

### 4. Book Details Page
- **Multi-Image Gallery**: High-resolution cover view with secondary thumbnail selectors.
- **Book Metadata Table**: ISBN-13, page count, publisher, and language.
- **Edition / Format Selector**: Hardcover, Paperback, E-Book, Audiobook.
- **Quantity Selector**: Plus/minus counter with stock limit validation.
- **Quick View Modal**: Preview and add to cart from any card without navigating away.
- **Customer Reviews & Ratings**: Score breakdown, rating progress bars, verified reader badges, helpful voting, and modal to submit new reviews.
- **Related Books**: Automated suggestions by genre.

### 5. Shopping Cart & Bag Page
- **Real-Time Summary**: Automatic subtotal, dynamic discount, tax (8%), and shipping calculation.
- **Free Shipping Bar**: Interactive progress bar unlocking Free Standard Shipping on orders $50+.
- **Voucher Promo Codes**: Built-in code validation (`WELCOME10`, `BOOKWORM20`, `SAVE5`, `SUMMER25`).
- **Item Management**: Quantity updates and removals with instant toast feedback.

### 6. Checkout Page
- **Contact & Shipping Address Form**: Real-time form validation for name, email, phone, street, city, state, and postal code.
- **Shipping Method Selection**: Standard ($4.99 or Free), Express ($11.99), Overnight ($19.99).
- **Payment UI**: Tabbed options for Credit/Debit Card (with live card formatting and CVV/Expiry validation), PayPal, Apple Pay, and Cash on Delivery.
- **Order Success Modal**: Instant order confirmation modal displaying order reference number, tracking ID, estimated delivery date, and receipt breakdown.

### 7. Authentication & Profile
- **Sign In**: Email and password validation with 1-click **Demo Reader Auto-fill**.
- **Register**: Full name, email, password strength checks, and terms agreement.
- **Forgot Password**: Password reset request workflow.
- **Account Dashboard (`/profile`)**:
  - Order history with status badges (*Processing*, *Shipped*, *Delivered*), tracking numbers, and delivery dates.
  - Address book manager: Add new addresses, delete, and set default shipping address.

### 8. Reading Wishlist (`/wishlist`)
- Save titles with the heart button on cards or details pages.
- 1-click **"Move All to Bag"** or individual item management.

---

## 🛠️ Tech Stack & Architecture

- **Core**: React 18, TypeScript, Vite 6
- **Routing**: React Router v6 (`react-router-dom`)
- **Styling**: Tailwind CSS with custom book paper color palette, Merriweather serif fonts, and book shadow elevations
- **Icons**: Lucide React
- **HTTP & Mock API**: Axios instance with request/response interceptors and simulated async network latency
- **State Management**:
  - `CartContext`: Cart items, promo code vouchers, shipping threshold logic, persistence in `localStorage`.
  - `AuthContext`: User profile, addresses, session token, authentication state.
  - `WishlistContext`: Wishlist items, persistence in `localStorage`.
  - `ToastContext`: Global notifications (*success*, *error*, *warning*, *info*).

---

## 📁 Project Structure

```text
c:\eCommerce_BookStore_BOB\
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── vite-env.d.ts
    ├── types/
    │   ├── book.ts
    │   ├── cart.ts
    │   ├── filter.ts
    │   ├── order.ts
    │   ├── review.ts
    │   ├── user.ts
    │   └── index.ts
    ├── data/
    │   ├── mockBooks.ts
    │   ├── mockCategories.ts
    │   ├── mockPromos.ts
    │   └── mockReviews.ts
    ├── services/
    │   ├── api.ts
    │   ├── authService.ts
    │   ├── bookService.ts
    │   └── orderService.ts
    ├── context/
    │   ├── AuthContext.tsx
    │   ├── CartContext.tsx
    │   ├── ToastContext.tsx
    │   └── WishlistContext.tsx
    ├── hooks/
    │   ├── useDebounce.ts
    │   └── useLocalStorage.ts
    ├── utils/
    │   ├── formatters.ts
    │   ├── helpers.ts
    │   └── validators.ts
    ├── components/
    │   ├── common/
    │   │   ├── Badge.tsx
    │   │   ├── Breadcrumbs.tsx
    │   │   ├── Button.tsx
    │   │   ├── EmptyState.tsx
    │   │   ├── Input.tsx
    │   │   ├── Modal.tsx
    │   │   ├── Pagination.tsx
    │   │   ├── QuantitySelector.tsx
    │   │   ├── Rating.tsx
    │   │   ├── ScrollToTopButton.tsx
    │   │   └── Skeleton.tsx
    │   ├── book/
    │   │   ├── BookCard.tsx
    │   │   ├── BookFilter.tsx
    │   │   ├── BookGrid.tsx
    │   │   ├── BookQuickView.tsx
    │   │   ├── BookReviews.tsx
    │   │   └── BookSort.tsx
    │   ├── cart/
    │   │   ├── CartItemRow.tsx
    │   │   ├── CartSummaryCard.tsx
    │   │   ├── FreeShippingBar.tsx
    │   │   └── PromoCodeInput.tsx
    │   ├── checkout/
    │   │   ├── AddressForm.tsx
    │   │   ├── OrderSuccessModal.tsx
    │   │   ├── PaymentForm.tsx
    │   │   └── ShippingMethodSelect.tsx
    │   ├── auth/
    │   │   ├── ForgotPasswordForm.tsx
    │   │   ├── LoginForm.tsx
    │   │   └── RegisterForm.tsx
    │   └── home/
    │       ├── BestsellerCarousel.tsx
    │       ├── CategoryGrid.tsx
    │       ├── FeaturedSection.tsx
    │       ├── HeroBanner.tsx
    │       ├── Newsletter.tsx
    │       ├── PromoBanner.tsx
    │       └── Testimonials.tsx
    ├── layouts/
    │   ├── CartDrawer.tsx
    │   ├── Footer.tsx
    │   ├── MainLayout.tsx
    │   ├── MobileMenu.tsx
    │   ├── Navbar.tsx
    │   └── SearchBar.tsx
    └── pages/
        ├── BookDetailsPage.tsx
        ├── BooksPage.tsx
        ├── CartPage.tsx
        ├── CheckoutPage.tsx
        ├── ForgotPasswordPage.tsx
        ├── HomePage.tsx
        ├── LoginPage.tsx
        ├── NotFoundPage.tsx
        ├── OrderConfirmationPage.tsx
        ├── ProfilePage.tsx
        ├── RegisterPage.tsx
        └── WishlistPage.tsx
```

---

## 🚀 Getting Started

### 1. Installation

```bash
npm install
```

### 2. Development Server

Start the local Vite development server:

```bash
npm run dev
```

Visit `http://localhost:3000` in your web browser.

### 3. Production Build

Type-check and bundle production assets:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## 🔑 Demo Credentials & Promotional Codes

### Demo Login
- **Email**: `eleanor.sterling@example.com`
- **Password**: `BookLover2024!`
- *(Or click the **Auto-fill** button on the Sign In page)*

### Active Voucher Codes
| Promo Code | Discount | Conditions |
|---|---|---|
| `WELCOME10` | 10% Off | Valid on all orders |
| `BOOKWORM20` | 20% Off | Minimum purchase of $40 |
| `SAVE5` | $5.00 Off | Minimum purchase of $25 |
| `SUMMER25` | 25% Off | Minimum purchase of $60 |
