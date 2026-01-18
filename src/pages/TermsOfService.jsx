import SEO from '../components/common/SEO';

const TermsOfService = () => {
  return (
    <>
      <SEO
        title="Terms of Service | StamPaper India"
        description="StamPaper Terms of Service. Read our terms and conditions for using our legal document platform."
        keywords="terms of service, terms and conditions, user agreement"
      />

      <section className="bg-primary-900 text-white py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-bold">Terms of Service</h1>
          <p className="text-primary-200 mt-2">Last Updated: January 2025</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-custom max-w-4xl">
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-primary-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-700 mb-6">
              By accessing or using StamPaper's platform, you agree to be bound by these Terms of Service.
              If you do not agree to these terms, please do not use our services.
            </p>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">2. Description of Service</h2>
            <p className="text-gray-700 mb-6">
              StamPaper is an online marketplace connecting users with verified stamp paper vendors across India.
              We facilitate the purchase and delivery of legal stamp papers and related services.
            </p>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">3. User Accounts</h2>
            <h3 className="text-xl font-semibold text-primary-800 mb-3">3.1 Registration</h3>
            <p className="text-gray-700 mb-4">To use certain features, you must register for an account. You agree to:</p>
            <ul className="list-disc ml-6 text-gray-700 mb-6">
              <li>Provide accurate and complete information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Notify us immediately of any unauthorized access</li>
              <li>Be responsible for all activities under your account</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">4. Orders and Payments</h2>
            <h3 className="text-xl font-semibold text-primary-800 mb-3">4.1 Placing Orders</h3>
            <p className="text-gray-700 mb-4">
              When you place an order, you are making an offer to purchase stamp papers and services.
              All orders are subject to acceptance by the vendor.
            </p>

            <h3 className="text-xl font-semibold text-primary-800 mb-3">4.2 Pricing</h3>
            <p className="text-gray-700 mb-4">
              Prices are displayed in Indian Rupees and include government stamp duty, service fees, and applicable charges.
              Prices may vary by state and vendor.
            </p>

            <h3 className="text-xl font-semibold text-primary-800 mb-3">4.3 Payment</h3>
            <p className="text-gray-700 mb-6">
              Payments are processed securely through authorized payment gateways. We do not store your payment card information.
            </p>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">5. Vendor Responsibilities</h2>
            <p className="text-gray-700 mb-4">Vendors on our platform must:</p>
            <ul className="list-disc ml-6 text-gray-700 mb-6">
              <li>Be licensed and authorized to sell stamp papers</li>
              <li>Provide authentic, legally valid stamp papers</li>
              <li>Fulfill orders within the specified timeframe</li>
              <li>Comply with all applicable laws and regulations</li>
              <li>Maintain professional standards of service</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">6. Cancellations and Refunds</h2>
            <p className="text-gray-700 mb-4">
              Cancellation and refund policies vary by vendor. Please review the vendor's specific policy before placing an order.
              Generally:
            </p>
            <ul className="list-disc ml-6 text-gray-700 mb-6">
              <li>Orders can be cancelled before processing begins</li>
              <li>Refunds are issued according to the vendor's policy</li>
              <li>Stamp duty paid to government authorities is non-refundable</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">7. Limitation of Liability</h2>
            <p className="text-gray-700 mb-6">
              StamPaper acts as a marketplace platform. We are not responsible for the actions or omissions of vendors,
              the quality of their services, or any disputes arising from transactions.
            </p>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">8. Intellectual Property</h2>
            <p className="text-gray-700 mb-6">
              All content on the platform, including logos, designs, and text, is owned by StamPaper or its licensors
              and is protected by intellectual property laws.
            </p>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">9. Prohibited Activities</h2>
            <p className="text-gray-700 mb-4">You agree not to:</p>
            <ul className="list-disc ml-6 text-gray-700 mb-6">
              <li>Use the platform for any illegal purpose</li>
              <li>Impersonate others or provide false information</li>
              <li>Interfere with the platform's operation</li>
              <li>Attempt to gain unauthorized access to systems</li>
              <li>Use automated means to access the platform without permission</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">10. Changes to Terms</h2>
            <p className="text-gray-700 mb-6">
              We reserve the right to modify these terms at any time. Continued use of the platform after changes
              constitutes acceptance of the modified terms.
            </p>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">11. Governing Law</h2>
            <p className="text-gray-700 mb-6">
              These terms are governed by the laws of India. Any disputes shall be subject to the exclusive
              jurisdiction of courts in Mumbai, Maharashtra.
            </p>

            <h2 className="text-2xl font-bold text-primary-900 mb-4">12. Contact Information</h2>
            <p className="text-gray-700">
              For questions about these terms, contact us at: <a href="mailto:legal@stampaper.in" className="text-primary-600 hover:underline">legal@stampaper.in</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default TermsOfService;