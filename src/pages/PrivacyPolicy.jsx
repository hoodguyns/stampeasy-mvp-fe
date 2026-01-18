import SEO from '../components/common/SEO';

const PrivacyPolicy = () => {
  return (
    <>
      <SEO
        title="Privacy Policy | StamPaper India"
        description="StamPaper Privacy Policy. Learn how we collect, use, and protect your personal information."
        keywords="privacy policy, data protection, user privacy"
      />

      <section className="bg-primary-900 text-white py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-bold">Privacy Policy</h1>
          <p className="text-primary-200 mt-2">Last Updated: January 2025</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-custom max-w-4xl">
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-primary-900 mb-4">1. Introduction</h2>
            <p className="text-gray-700 mb-6">
              StamPaper ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy
              explains how we collect, use, disclose, and safeguard your information when you use our platform.
            </p>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">2. Information We Collect</h2>
            <h3 className="text-xl font-semibold text-primary-800 mb-3">2.1 Personal Information</h3>
            <p className="text-gray-700 mb-4">We collect information that you provide directly to us, including:</p>
            <ul className="list-disc ml-6 text-gray-700 mb-6">
              <li>Name, email address, phone number</li>
              <li>Billing and shipping address</li>
              <li>Payment information (processed securely through third-party payment processors)</li>
              <li>Business information (for vendors)</li>
              <li>Identity verification documents</li>
            </ul>

            <h3 className="text-xl font-semibold text-primary-800 mb-3">2.2 Automatically Collected Information</h3>
            <ul className="list-disc ml-6 text-gray-700 mb-6">
              <li>IP address and browser type</li>
              <li>Device information</li>
              <li>Usage data and analytics</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">3. How We Use Your Information</h2>
            <p className="text-gray-700 mb-4">We use the collected information for:</p>
            <ul className="list-disc ml-6 text-gray-700 mb-6">
              <li>Processing and fulfilling orders</li>
              <li>Communicating with you about orders and services</li>
              <li>Improving our platform and user experience</li>
              <li>Preventing fraud and ensuring security</li>
              <li>Complying with legal obligations</li>
              <li>Marketing and promotional communications (with your consent)</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">4. Information Sharing</h2>
            <p className="text-gray-700 mb-4">We may share your information with:</p>
            <ul className="list-disc ml-6 text-gray-700 mb-6">
              <li>Vendors to fulfill your orders</li>
              <li>Payment processors for transaction processing</li>
              <li>Service providers who assist in operating our platform</li>
              <li>Law enforcement when required by law</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">5. Data Security</h2>
            <p className="text-gray-700 mb-6">
              We implement appropriate technical and organizational measures to protect your personal information.
              However, no method of transmission over the Internet is 100% secure.
            </p>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">6. Your Rights</h2>
            <p className="text-gray-700 mb-4">You have the right to:</p>
            <ul className="list-disc ml-6 text-gray-700 mb-6">
              <li>Access your personal information</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Opt-out of marketing communications</li>
              <li>Withdraw consent</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">7. Contact Us</h2>
            <p className="text-gray-700 mb-6">
              For privacy-related questions, contact us at: <a href="mailto:privacy@stampaper.in" className="text-primary-600 hover:underline">privacy@stampaper.in</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicy;