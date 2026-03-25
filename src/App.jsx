
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import ScrollToTop from './components/common/ScrollToTop';
import PrivateRoute from './components/auth/PrivateRoute';
import { initializeAnalytics } from './utils/analytics';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import VendorMarketplace from './pages/VendorMarketplace';
import VendorOnboarding from './pages/VendorOnboarding';
import VendorDashboard from './pages/VendorDashboard';
import CustomerDashboard from './pages/CustomerDashboard';
import LegalGuide from './pages/LegalGuide';
import Pricing from './pages/Pricing';
import EStampingComparison from './pages/EStampingComparison';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';
import AdminAnalytics from './pages/AdminAnalytics';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';

function App() {
  useEffect(() => {
    initializeAnalytics();
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/vendors" element={<VendorMarketplace />} />
            <Route path="/legal-guide" element={<LegalGuide />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/why-us" element={<EStampingComparison />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            
            {/* Protected Routes */}
            <Route path="/vendor/onboard" element={
              <PrivateRoute role="vendor">
                <VendorOnboarding />
              </PrivateRoute>
            } />
            <Route path="/vendor/dashboard" element={
              <PrivateRoute role="vendor">
                <VendorDashboard />
              </PrivateRoute>
            } />
            <Route path="/customer/dashboard" element={
              <PrivateRoute role="customer">
                <CustomerDashboard />
              </PrivateRoute>
            } />
            <Route path="/checkout" element={
              <PrivateRoute role="customer">
                <Checkout />
              </PrivateRoute>
            } />
            <Route path="/admin/analytics" element={
              <PrivateRoute role="admin">
                <AdminAnalytics />
              </PrivateRoute>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;