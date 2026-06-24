# NepaHub Frontend Quality Assurance Audit

**Date:** June 24, 2026
**Auditor:** AI-assisted code review
**Scope:** Full frontend source: routing (App.tsx), layout (Navbar, MobileNav, Footer), all 35+ page components, state management (StoreContext), data layer (brands/products), UI components, empty states, forms
**Methodology:** Static code analysis of all source files. No runtime testing.

---

## 1. ROUTING & NAVIGATION — Score: 7/10

**What works well:**
- 44 routes defined with lazy loading and `<Suspense>` fallback
- 404 catch-all (`path="*"`) properly renders `NotFoundPage` at line 133
- Error pages for 500, network error, session expiry — all routed
- All footer links (`/about`, `/contact`, `/coupons`, `/notifications`, `/refer`, `/support/tickets`) have corresponding routes in `App.tsx`
- All policy pages routed (`/privacy`, `/terms`, `/shipping-policy`, `/returns-policy`)
- `/help` and `/support/tickets` properly routed

**Issues:**

| # | Issue | File | Severity |
|---|-------|------|----------|
| N1 | **No breadcrumb component exists anywhere in the codebase** | All pages | High |
| N2 | `Navbar.tsx` "My Orders" link always visible — no auth guard | `src/components/layout/Navbar.tsx:13` | Medium |
| N3 | `MobileNav.tsx` bottom tabs always rendered — visible on Login, Register, Checkout, Order Success pages | `src/components/layout/Layout.tsx:12` | Medium |
| N4 | No back button on `BrandProfilePage` | `src/pages/BrandProfilePage.tsx` | Low |
| N5 | No back button on `ProductDetailPage` | `src/pages/ProductDetailPage.tsx` | Low |
| N6 | No route protection — `/admin`, `/brand-dashboard`, `/profile` accessible without auth | All pages | Medium |

---

## 2. STATE MANAGEMENT — Score: 4/10

**What works well:**
- Clean useReducer pattern with typed action types (25+ actions)
- StoreProvider pattern with context
- Good separation of concerns between context, data, and UI

**Issues:**

| # | Issue | File | Severity |
|---|-------|------|----------|
| S1 | **No data persistence — all state lost on page refresh** | `src/context/StoreContext.tsx` | **Critical** |
| S2 | Login writes auth to `localStorage` but StoreContext initial state is always `null` — never reads localStorage on mount | `src/pages/LoginPage.tsx:47`, `StoreContext.tsx` | **Critical** |
| S3 | **Checkout never calls `addOrder` — order is not saved to store.** Step 4 `useEffect` generates order number and clears cart but does not persist order. OrderSuccessPage and OrderTrackingPage find no matching order. | `src/pages/CheckoutPage.tsx:112-118` | **Critical** |
| S4 | Cart uses `slug` as product identifier — potential collisions if slugs repeat across categories | `StoreContext.tsx` line ~194 | Medium |
| S5 | No API layer — no fetch/axios calls anywhere. All data is static JSON. | Entire project | High |

---

## 3. CUSTOMER FLOW — Score: 3/10

**Broken paths:**

```
Homepage → ... → Cart → Checkout → Order Success → Order Tracking → Review
```

| Step | Status | Detail |
|------|--------|--------|
| Homepage → Brand | ✅ | Hero, categories, featured brands all link correctly |
| Brand → Products | ✅ | Brand profile shows products with links to `/products/:slug` |
| Product → Cart | ✅ | Add to cart works with size/color/quantity |
| Cart → Checkout | ✅ | Proceed to checkout navigates to `/checkout` |
| Checkout → Place Order | ⚠️ | Step 4 shows success UI with order number but order is **not saved** (see S3) |
| Order Success | ❌ | `OrderSuccessPage` tries `orders.find((o) => o.id === orderId)` — always returns undefined (see S3). Renders "Order Confirmed!" but no order details, no items, no shipping address |
| Order Tracking | ❌ | `OrderTrackingPage` also cannot find order — shows empty state |
| Write Review | ❌ | No "Write a Review" CTA exists anywhere. Product detail shows reviews but no submission flow |
| Return Item | ❌ | "Return Item" button in MyOrders has no onClick handler — dead end |
| Reorder | ❌ | "Reorder" button in MyOrders has no onClick handler — dead end |

**Additional flow issues:**

| # | Issue | File |
|---|-------|------|
| CF1 | Wishlist "Share" copies `window.location.href` which is always `/wishlist` — not user-specific | `src/pages/WishlistPage.tsx:41` |
| CF2 | Coupon input in cart toggles hardcoded 10% — no actual coupon system | `src/pages/CartPage.tsx:33` |
| CF3 | No stock/quantity on product data — all products look "in stock" always | `src/data/products.ts` |
| CF4 | No "Sold by [Brand]" or clickable brand link on ProductDetailPage | `src/pages/ProductDetailPage.tsx` |
| CF5 | No back-in-stock notification or subscribe option | All pages |
| CF6 | No gift card or "Send as Gift" flow | All pages |

---

## 4. SELLER FLOW — Score: 2/10

```
Sell → Onboarding → Submit → Approval → Dashboard → Add Product → Manage Orders
```

| Step | Status | Detail |
|------|--------|--------|
| Landing → Onboarding | ✅ | `/sell` → CTA to `/seller-onboarding` |
| 7-step wizard (steps 1-5) | ⚠️ | Collects data but no API submission. Documents upload to nowhere. |
| Step 5 Submit | ⚠️ | Shows success animation but doesn't submit to any backend |
| Step 6 Status | ❌ | Shows "Pending Approval" forever with a "Simulate Approval" button — pure theater |
| Step 7 Dashboard | ❌ | Never navigates to. Stepper has "Dashboard" step icon but no redirect to `/brand-dashboard` |
| Brand Dashboard | ❌ | "Add Product" button exists but links nowhere — no `/brand/products/new` page or flow |
| Manage Orders | ⚠️ | Shows mock orders — no real fulfillment actions |
| Analytics | ⚠️ | Static numbers — no charts, no export |
| Customer management | ⚠️ | Mock data — no real customer communication |

**Key gaps:**
- No product creation form/page anywhere in the codebase
- No inventory management
- No fulfillment workflow (mark shipped, add tracking)
- No return/refund management from seller side
- No real onboarding → admin → activation pipeline

---

## 5. ADMIN FLOW — Score: 1/10

| Tab | Status | Detail |
|-----|--------|--------|
| Overview | ⚠️ | Shows mock stats |
| Brand Approvals | ❌ | Badge=3 pending. Approve/Reject buttons exist but don't persist. No connection to seller data. |
| Seller Approval | ❌ | Tab exists. No sellers actually arrive for approval. |
| Product Approvals | ❌ | Badge=7 pending. No actual product submissions to review. |
| Orders | ⚠️ | Shows mock orders. No actions modify real data. |
| Users | ⚠️ | Lists mock users. No ban/verify/suspend actions work. |
| Support Tickets | ❌ | No real ticket pipeline from user → admin |
| Dispute Resolution | ❌ | Mock data |
| Payout Management | ❌ | Mock data |
| Commission Mgmt | ❌ | Mock commission tiers — no actual commission calculation |
| Analytics | ⚠️ | Mock bar chart — no date filtering, no export |

---

## 6. MOBILE — Score: 5/10

| # | Issue | Severity |
|---|-------|----------|
| M1 | **Dual mobile navigation conflict:** Hamburger drawer (9 items, Navbar.tsx:28-38) competes with bottom tab bar (5 items, MobileNav.tsx). Items differ between the two. | High |
| M2 | **No Cart in mobile bottom nav:** 5 tabs (Home, Brands, Search, Wishlist, Profile) exclude ShoppingBag. Mobile users can't one-tap cart. | High |
| M3 | **MobileNav rendered on checkout/auth screens:** Bottom tab bar shows during Login, Register, Checkout, Order Success. | Medium |
| M4 | Search in mobile bottom tab navigates to `/search` (full page) while desktop search opens an inline dropdown — inconsistent UX | Low |
| M5 | ProductsPage filter sidebar likely opens as drawer on mobile — touch targets may be small | Low |
| M6 | Admin/Brand dashboard tables use `overflow-x-auto` with `min-w-[600px]` — functional but cramped at 320px | Low |

---

## 7. MARKETPLACE IDENTITY — Score: 3/10

| # | Gap | Impact |
|---|-----|--------|
| MK1 | **"Made in Nepal" value prop is invisible.** Hero section uses generic "Discover Premium Products." No mention of Nepal, artisans, or local craftsmanship. | Brand identity |
| MK2 | **No brand verification/trust badges** on brand cards or profiles — no "Verified", "Nepali Owned", "Handmade" indicators | Trust |
| MK3 | **No brand stories / "Meet the Makers"** section on homepage | Emotional connection |
| MK4 | **No origin map** showing where in Nepal brands are based | Geography |
| MK5 | **No collection curation** — no "Editor's Pick", "Festival Collection", "Kathmandu Artisans" | Merchandising |
| MK6 | **No social impact messaging** — no section about job creation, women artisans, sustainability | Purpose |
| MK7 | **No community features** — no user photos, no "#NepaHub" feed, no customer stories | Engagement |

---

## 8. ACCESSIBILITY — Score: 4/10

| # | Issue | WCAG |
|---|-------|------|
| A1 | No skip-to-content link | 2.4.1 Bypass Blocks |
| A2 | Many icon-only buttons lack `aria-label` (heart, X, hamburger) | 4.1.2 Name, Role, Value |
| A3 | No ARIA live regions for dynamic content (cart count, wishlist toggle) | 4.1.3 Status Messages |
| A4 | No `<h1>` on several pages — styled divs used instead | 1.3.1 Info and Relationships |
| A5 | Focus states likely insufficient on custom clickable elements | 2.4.7 Focus Visible |
| A6 | Color contrast of `text-muted` (gray-500) on light backgrounds may fail WCAG AA | 1.4.3 Contrast |
| A7 | No error boundary in app hierarchy | 4.1.2 |
| A8 | Touch targets may be under 44x44px on some icon buttons | 2.5.8 Target Size |

---

## 9. UI / DESIGN SYSTEM — Score: 8/10

**Strengths:**
- Clean design system with consistent typography (font-heading, heading-h1, etc.)
- Radix UI primitives for accessible components
- Framer Motion animations are tasteful and consistent
- Good responsive grid layouts
- Separate Input, Button, Card, Separator primitives
- Empty states component for Cart/Wishlist/Orders/Search

**Issues:**

| # | Issue | Severity |
|---|-------|----------|
| U1 | Hardcoded color values (`bg-[#F8FAFC]`, `text-[#0F172A]`) instead of Tailwind theme tokens — inconsistent across pages | Medium |
| U2 | Duplicate animation variants (`fadeUp`, `scaleIn`, `staggerContainer`) redefined in every page — ~10x code duplication | Low |
| U3 | No dark mode support — despite Settings tab having Moon/Sun icon imports, no toggle works | Medium |
| U4 | `<title>` in `index.html` still "Vite + React + TS" | Low |
| U5 | No favicon or PWA manifest | Low |
| U6 | No SEO meta tags — no OG tags, no JSON-LD structured data | Medium |
| U7 | Suspense fallback is generic `Loader2` spinner — no branded skeleton loaders | Low |
| U8 | StoreContext reducer is 1000+ lines — could be split into domain-specific reducers | Low |
| U9 | Seller onboarding Step 7 (Dashboard) icon (Store) duplicates Step 2 (Brand) icon (Store) | Low |

---

## 10. MISSING STATES — Score: 5/10

| State | Coverage | Detail |
|-------|----------|--------|
| Loading | ❌ | Only Suspense spinner. No skeleton loaders for product grids, order lists, brand profiles. |
| Empty — Cart | ✅ | EmptyCart component with link to `/products` |
| Empty — Wishlist | ✅ | EmptyWishlist component with link to `/products` |
| Empty — Orders | ✅ | EmptyOrders with 4 variants (active, delivered, cancelled, all) |
| Empty — Search | ✅ | EmptySearch with "no results" message |
| Empty — Notifications | ❌ | Not handled |
| Empty — Addresses | ❌ | Not handled |
| Empty — Following | ❌ | Not handled |
| Empty — Rewards | ❌ | Not handled |
| Empty — Coupons | ❌ | Not handled |
| Empty — Support Tickets | ❌ | Not handled |
| Empty — Returns | ❌ | Not handled |
| Error | ❌ | No error boundary. `ServerErrorPage` exists at `/error/500` but no app-level error boundary catches errors. |
| Offline | ❌ | Not handled |
| Auth Required | ❌ | No protected routes |

---

## 11. SECURITY — Score: 3/10

| # | Issue | Severity |
|---|-------|----------|
| SEC1 | No authentication — admin and seller dashboards fully open | **Critical** |
| SEC2 | Hardcoded credentials in `LoginPage.tsx:46-48` | High |
| SEC3 | No route protection — all pages accessible without login | High |
| SEC4 | No XSS protection review done — potential risk if user-generated content is introduced | Medium |
| SEC5 | No CSRF tokens, no HTTP-only cookies, no secure session handling | Medium |
| SEC6 | No input sanitization on checkout forms beyond basic validation | Medium |

---

## 12. INVESTOR READINESS — Score: 4/10

**Strengths that build confidence:**
- Architecture is clean and scalable (lazy loading, typed state, component separation)
- Modern tech stack (React 19, TypeScript 6, Vite 8, Tailwind v4, Radix, Framer Motion)
- 44 routes with proper lazy loading and code splitting
- Comprehensive data model (24 brands, 150 products)
- Strong design system and UI consistency
- Loading states, empty states, and animations show attention to detail

**Concerns for investment:**
| Concern | Severity | Detail |
|---------|----------|--------|
| No backend integration | 🚩🚩🚩 | Zero API calls. Entire marketplace is static. No path to production without months of backend work. |
| Core purchase flow broken | 🚩🚩🚩 | Checkout → Order Success → Tracking is broken. Orders never saved. Critical ecommerce flow. |
| No data persistence | 🚩🚩🚩 | Cart/wishlist/orders vanish on refresh. Not functional as an MVP. |
| Seller and admin flows are theater | 🚩🚩🚩 | No real submission, approval, or management workflows. |
| SEO absent | 🚩🚩 | No meta tags, OG images, JSON-LD. Marketplace cannot acquire organic traffic. |
| "Made in Nepal" USP invisible | 🚩🚩 | The unique value proposition is entirely absent from the UI. |

---

## 13. RECOMMENDED FIX ORDER

### Phase 1: Critical Fixes (Week 1)
1. **Fix checkout → order persistence**: Call `addOrder` before `clearCart()` in CheckoutPage `useEffect`. Ensure order is saved to store so OrderSuccessPage and OrderTrackingPage can find it.
2. **Add state persistence**: Store cart, wishlist, and auth in localStorage. Read on StoreContext mount.
3. **Add auth guard**: Protect `/admin`, `/brand-dashboard`, `/profile`, `/my-orders`, `/wishlist` with redirect to `/login`.

### Phase 2: Missing Core UX (Week 2)
4. **Add breadcrumb component**: Build `<Breadcrumb>` component and integrate across all pages.
5. **Merge mobile navigation**: Decide between hamburger drawer vs bottom tabs (pick one). Add Cart to chosen mobile nav.
6. **Hide MobileNav** on checkout, auth, and order success pages.

### Phase 3: Marketplace Identity (Week 3)
7. **Rework hero for "Made in Nepal" messaging**
8. **Add brand verification badges** and trust indicators
9. **Add brand story section** to homepage
10. **Add product origin info** to product detail pages

### Phase 4: Functional Completeness (Week 4-5)
11. **Add real auth** with JWT, session management, protected routes
12. **Build seller product creation form** at `/brand/products/new`
13. **Connect checkout** to payment gateway (Khalti/esewa or Stripe)
14. **Add Nepal-specific address fields** (Province, District, Municipality)

### Phase 5: Quality (Week 6-8)
15. **Add skeleton loaders** across all pages
16. **Fix all dead-end buttons** (Rate & Review, Return, Reorder)
17. **Add missing empty states** (Notifications, Addresses, Following, etc.)
18. **Fix accessibility issues** (skip-to-content, aria-labels, heading hierarchy)
19. **Add SEO meta tags** and structured data
20. **Add error boundary** with fallback UI
21. **Fix hardcoded colors** — migrate to theme tokens

---

## 14. FINAL SCORES

| Category | Score | Summary |
|----------|-------|---------|
| Routing & Navigation | 7/10 | Comprehensive 44 routes, lazy loaded, 404 catch-all. **Lacks breadcrumbs** and route protection. |
| State Management | 4/10 | Clean architecture but **no persistence, no API layer, critical checkout bug**. |
| Customer Flow | 3/10 | **Checkout → Order Success is broken.** Core ecommerce loop is non-functional. |
| Seller Flow | 2/10 | Entire pipeline is visual-only. No real onboarding, product creation, or order management. |
| Admin Flow | 1/10 | 11 mock tabs with no functional workflow. Not operational in any sense. |
| Mobile | 5/10 | Responsive layout works. **Dual nav conflict and missing cart** are significant gaps. |
| Marketplace Identity | 3/10 | "Made in Nepal" USP is invisible. No storytelling, verification, or community features. |
| Accessibility | 4/10 | Radix helps but major gaps (skip-to-content, aria, focus, heading hierarchy). |
| UI / Design System | 8/10 | Strong design system, consistent animations, good component primitives. Some color token inconsistency. |
| Missing States | 5/10 | Core empty states done (cart/wishlist/orders/search). 7+ states missing. No loading skeletons. |
| Security | 3/10 | No auth, open dashboards, hardcoded credentials. Not production-secure in any way. |
| Investor Readiness | 4/10 | Clean architecture inspires confidence. **Non-functional core purchase flow and zero backend integration are dealbreakers.** |

## OVERALL FRONTEND SCORE: **4.1/10**

### Verdict
NepaHub has a **strong visual and architectural foundation** — the component structure, routing, design system, and animations are well-executed. However, the application is fundamentally **non-functional as a marketplace**: the core purchase flow breaks at checkout, all data vanishes on refresh, seller and admin workflows are simulated, and the "Made in Nepal" differentiator is entirely absent from the UI. This is a high-fidelity prototype that requires 2–4 months of focused engineering to reach an investable MVP state.

**Priority fix first:** Fix the checkout → order persistence bug (S3, lines 112-118 of CheckoutPage.tsx). It's a one-line change (`addOrder(order)` before `clearCart()`) and unblocks the entire customer journey.
