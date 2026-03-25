
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import CheckoutStepper from '../components/checkout/CheckoutStepper';
import KYCStep from '../components/checkout/KYCStep';
import DocumentUpload from '../components/checkout/DocumentUpload';
import SEO from '../components/common/SEO';
import checkoutConfig from '../config/checkoutConfig.json';

const steps = [
  { id: 1, name: 'Details', description: 'Order information' },
  { id: 2, name: 'Documents', description: 'Upload files' },
  { id: 3, name: 'KYC', description: 'Verification' },
  { id: 4, name: 'Review', description: 'Confirm order' },
  { id: 5, name: 'Payment', description: 'Complete order' }
];

export default function Checkout() {
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [orderData, setOrderData] = useState<any>({});
  const orderAmount = 55000; // Example amount > KYC threshold

  const requiresKYC = orderAmount > checkoutConfig.kycThreshold;

  const handleNext = () => {
    setCurrentStep(prev => Math.min(prev + 1, steps.length));
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  return (
    <>
      <SEO
        title="Checkout | StamPaper"
        description="Complete your stamp paper order"
        keywords="checkout, order stamp paper, payment"
        schema=""
      />

      <section className="py-12 bg-gray-50 min-h-screen">
        <div className="container-custom max-w-4xl">
          <h1 className="text-3xl font-bold text-primary-900 mb-8">Checkout</h1>

          <CheckoutStepper currentStep={currentStep} steps={steps} />

          <div className="card p-8">
            {currentStep === 1 && (
              <div>
                <h3 className="text-xl font-bold mb-4">Order Details</h3>
                <p>Order form content here...</p>
                <button onClick={handleNext} className="btn btn-primary mt-4">
                  Continue
                </button>
              </div>
            )}

            {currentStep === 2 && (
              <div>
                <h3 className="text-xl font-bold mb-4">Upload Documents</h3>
                <DocumentUpload onFilesUploaded={(files) => setOrderData({ ...orderData, documents: files })} />
                <div className="flex gap-4 mt-6">
                  <button onClick={handlePrevious} className="btn btn-outline">
                    Back
                  </button>
                  <button onClick={handleNext} className="btn btn-primary">
                    Continue
                  </button>
                </div>
              </div>
            )}

            {currentStep === 3 && requiresKYC && (
              <div>
                <KYCStep
                  userId={user?.id || ''}
                  onComplete={(kycData) => {
                    setOrderData({ ...orderData, kyc: kycData });
                    handleNext();
                  }}
                />
              </div>
            )}

            {currentStep === 3 && !requiresKYC && (
              <div className="text-center py-8">
                <p className="text-gray-600 mb-4">KYC not required for this order</p>
                <button onClick={handleNext} className="btn btn-primary">
                  Continue to Review
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}