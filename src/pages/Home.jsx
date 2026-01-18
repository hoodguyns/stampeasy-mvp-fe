import Hero from '../components/home/Hero';
import SearchForm from '../components/home/SearchForm';
import Features from '../components/home/Features';
import HowItWorks from '../components/home/HowItWorks';
import StampPaperTypes from '../components/home/StampPaperTypes';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import SEO from '../components/common/SEO';

const Home = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "StamPaper",
    "description": "India's leading platform for legal stamp paper delivery",
    "url": "https://stampaper.in",
    "telephone": "+91-98765-43210",
    "email": "support@stampaper.in",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN"
    },
    "serviceType": ["Stamp Paper Delivery", "Legal Document Services", "Notarization"],
    "areaServed": {
      "@type": "Country",
      "name": "India"
    }
  };

  return (
    <>
      <SEO
        title="StamPaper - Legal Stamp Papers Delivered to Your Doorstep | India"
        description="Order authentic legal stamp papers online from verified vendors across India. Fast delivery, notarization, and document typing services available. 100% government-recognized."
        keywords="stamp paper, legal documents, e-stamp, notary services, India, legal stamp paper delivery, rent agreement, affidavit"
        schema={schema}
      />
      <Hero />
      <SearchForm />
      <Features />
      <HowItWorks />
      <StampPaperTypes />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
};

export default Home;