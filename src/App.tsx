import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { StoreProvider } from '@/context/StoreContext'
import { Layout } from '@/components/layout/Layout'
import { Loader2 } from 'lucide-react'

const HomePage = lazy(() => import('@/pages/HomePage'))
const BrandsPage = lazy(() => import('@/pages/BrandsPage'))
const ProductsPage = lazy(() => import('@/pages/ProductsPage'))
const ProductDetailPage = lazy(() => import('@/pages/ProductDetailPage'))
const BrandProfilePage = lazy(() => import('@/pages/BrandProfilePage'))
const WishlistPage = lazy(() => import('@/pages/WishlistPage'))
const CartPage = lazy(() => import('@/pages/CartPage'))
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage'))
const ProfilePage = lazy(() => import('@/pages/ProfilePage'))
const StyleQuizPage = lazy(() => import('@/pages/StyleQuizPage'))
const FashionJournalPage = lazy(() => import('@/pages/FashionJournalPage'))
const MyOrdersPage = lazy(() => import('@/pages/MyOrdersPage'))
const OrderTrackingPage = lazy(() => import('@/pages/OrderTrackingPage'))
const ReturnRequestPage = lazy(() => import('@/pages/ReturnRequestPage'))
const FollowingPage = lazy(() => import('@/pages/FollowingPage'))
const RewardsPage = lazy(() => import('@/pages/RewardsPage'))
const SellOnNepaHubPage = lazy(() => import('@/pages/SellOnNepaHubPage'))
const BrandDashboardPage = lazy(() => import('@/pages/BrandDashboardPage'))
const AdminDashboardPage = lazy(() => import('@/pages/AdminDashboardPage'))
const HelpCenterPage = lazy(() => import('@/pages/HelpCenterPage'))
const SupportTicketPage = lazy(() => import('@/pages/SupportTicketPage'))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const RegisterPage = lazy(() => import('@/pages/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('@/pages/ForgotPasswordPage'))
const ResetPasswordPage = lazy(() => import('@/pages/ResetPasswordPage'))
const VerifyEmailPage = lazy(() => import('@/pages/VerifyEmailPage'))
const OnboardingPage = lazy(() => import('@/pages/OnboardingPage'))
const NotificationCenterPage = lazy(() => import('@/pages/NotificationCenterPage'))
const SearchPage = lazy(() => import('@/pages/SearchPage'))
const PaymentPage = lazy(() => import('@/pages/PaymentPage'))
const WalletPage = lazy(() => import('@/pages/WalletPage'))
const CouponsPage = lazy(() => import('@/pages/CouponsPage'))
const AddressPage = lazy(() => import('@/pages/AddressPage'))
const AccountSettingsPage = lazy(() => import('@/pages/AccountSettingsPage'))
const ReferEarnPage = lazy(() => import('@/pages/ReferEarnPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
const ServerErrorPage = lazy(() => import('@/pages/ServerErrorPage'))
const NetworkErrorPage = lazy(() => import('@/pages/NetworkErrorPage'))
const SessionExpiredPage = lazy(() => import('@/pages/SessionExpiredPage'))
const SellerOnboardingPage = lazy(() => import('@/pages/SellerOnboardingPage'))
const LogisticsPage = lazy(() => import('@/pages/LogisticsPage'))
const CommissionPage = lazy(() => import('@/pages/CommissionPage'))
const PayoutPage = lazy(() => import('@/pages/PayoutPage'))
const SellerAnalyticsPage = lazy(() => import('@/pages/SellerAnalyticsPage'))
const CustomerManagementPage = lazy(() => import('@/pages/CustomerManagementPage'))
const SellerNotificationsPage = lazy(() => import('@/pages/SellerNotificationsPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const PrivacyPolicyPage = lazy(() => import('@/pages/PrivacyPolicyPage'))
const TermsConditionsPage = lazy(() => import('@/pages/TermsConditionsPage'))
const ShippingPolicyPage = lazy(() => import('@/pages/ShippingPolicyPage'))
const ReturnsPolicyPage = lazy(() => import('@/pages/ReturnsPolicyPage'))
const OutfitBuilderPage = lazy(() => import('@/pages/OutfitBuilderPage'))
const OrderSuccessPage = lazy(() => import('@/pages/OrderSuccessPage'))

function RouteLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-accent" />
    </div>
  )
}

function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Layout>
          <AnimatePresence mode="wait">
            <Suspense fallback={<RouteLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/brands" element={<BrandsPage />} />
                <Route path="/brands/:slug" element={<BrandProfilePage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/products/:slug" element={<ProductDetailPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/style-quiz" element={<StyleQuizPage />} />
                <Route path="/outfit-builder" element={<OutfitBuilderPage />} />
                <Route path="/journal" element={<FashionJournalPage />} />
                <Route path="/my-orders" element={<MyOrdersPage />} />
                <Route path="/orders/:orderId" element={<OrderTrackingPage />} />
                <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
                <Route path="/return-request" element={<ReturnRequestPage />} />
                <Route path="/return-request/:orderId/:productId" element={<ReturnRequestPage />} />
                <Route path="/following" element={<FollowingPage />} />
                <Route path="/rewards" element={<RewardsPage />} />
                <Route path="/sell" element={<SellOnNepaHubPage />} />
                <Route path="/brand-dashboard" element={<BrandDashboardPage />} />
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="/help" element={<HelpCenterPage />} />
                <Route path="/support/tickets" element={<SupportTicketPage />} />
                <Route path="/support/new" element={<SupportTicketPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />
                <Route path="/verify-email" element={<VerifyEmailPage />} />
                <Route path="/onboarding" element={<OnboardingPage />} />
                <Route path="/notifications" element={<NotificationCenterPage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/payment" element={<PaymentPage />} />
                <Route path="/wallet" element={<WalletPage />} />
                <Route path="/coupons" element={<CouponsPage />} />
                <Route path="/addresses" element={<AddressPage />} />
                <Route path="/settings" element={<AccountSettingsPage />} />
                <Route path="/refer" element={<ReferEarnPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy" element={<PrivacyPolicyPage />} />
                <Route path="/terms" element={<TermsConditionsPage />} />
                <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
                <Route path="/returns-policy" element={<ReturnsPolicyPage />} />
                <Route path="/seller-onboarding" element={<SellerOnboardingPage />} />
                <Route path="/seller/logistics" element={<LogisticsPage />} />
                <Route path="/seller/commission" element={<CommissionPage />} />
                <Route path="/seller/payouts" element={<PayoutPage />} />
                <Route path="/seller/analytics" element={<SellerAnalyticsPage />} />
                <Route path="/seller/customers" element={<CustomerManagementPage />} />
                <Route path="/seller/notifications" element={<SellerNotificationsPage />} />
                <Route path="/error/500" element={<ServerErrorPage />} />
                <Route path="/error/network" element={<NetworkErrorPage />} />
                <Route path="/error/session" element={<SessionExpiredPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </AnimatePresence>
        </Layout>
      </BrowserRouter>
    </StoreProvider>
  )
}

export default App
