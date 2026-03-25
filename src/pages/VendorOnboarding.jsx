
import { useLocation } from 'react-router-dom';
import OnboardingForm from '../components/vendor/OnboardingForm';
import SEO from '../components/common/SEO';
import { CheckCircle } from 'lucide-react';

export default function VendorOnboarding() {
  const location = useLocation();
  const message = location.state?.message;

  return (
    <>
      <SEO
        title="Vendor Onboarding | StamPaper"
        description="Complete your vendor registration to start providing legal services on StamPaper"
        keywords="vendor registration, become vendor, stamp paper vendor"
        schema=""
      />

      <section className="py-12 bg-gray-50 min-h-screen">
        <div className="container-custom">
          {message && (
            <div className="max-w-3xl mx-auto mb-8">
              <div className="bg-green-50 border-l-4 border-green-500 p-4 flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-green-900">{message}</h4>
                  <p className="text-sm text-green-800 mt-1">
                    Our team will review your application and contact you within 2-3 business days.
                  </p>
                </div>
              </div>
            </div>
          )}

          <OnboardingForm />
        </div>
      </section>
    </>
  );
}