import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import VendorMarketplace from './pages/VendorMarketplace';
import VendorOnboarding from './pages/VendorOnboarding';
import LegalGuide from './pages/LegalGuide';
import Pricing from './pages/Pricing';
import EStampingComparison from './pages/EStampingComparison';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import ScrollToTop from './components/common/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/vendors" element={<VendorMarketplace />} />
            <Route path="/become-vendor" element={<VendorOnboarding />} />
            <Route path="/legal-guide" element={<LegalGuide />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/why-us" element={<EStampingComparison />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;