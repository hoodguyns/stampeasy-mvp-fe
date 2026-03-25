import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SchemaForm from './SchemaForm';
import vendorOnboardSchema from '../../config/vendorOnboardSchema.json';
import axios from 'axios';
import { AlertCircle, CheckCircle } from 'lucide-react';

const API_BASE_URL = (import.meta as any).env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export default function OnboardingForm() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (formData: any) => {
    setSubmitting(true);
    setError('');

    try {
      await axios.post(`${API_BASE_URL}/vendors/onboard`, {
        ...formData,
        status: 'pending_verification'
      });

      setSuccess(true);
      
      // Redirect after 2 seconds
      setTimeout(() => {
        navigate('/vendor/dashboard', {
          state: { message: 'Onboarding application submitted successfully!' }
        });
      }, 2000);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to submit onboarding form');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-green-50 border-l-4 border-green-500 p-8 rounded">
          <div className="flex items-start gap-4">
            <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">
                Onboarding Application Submitted!
              </h3>
              <p className="text-green-800">
                Thank you for applying. Our team will review your application within 2-3 business days.
                You'll receive an email confirmation shortly.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {error && (
        <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-red-800">{error}</p>
        </div>
      )}

      <div className="card p-8">
        <h2 className="text-2xl font-bold text-primary-900 mb-2">Vendor Registration</h2>
        <p className="text-gray-600 mb-8">
          Please provide complete information about your business to get verified on StamPaper
        </p>

        <SchemaForm
          schema={vendorOnboardSchema as any}
          onSubmit={handleSubmit}
          initialData={{}}
        />

        <div className="mt-8 flex items-center justify-center">
          {submitting && (
            <div className="text-center">
              <div className="inline-block">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
              <p className="text-gray-600 mt-3">Submitting your application...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
