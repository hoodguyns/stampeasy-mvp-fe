import { useState } from 'react';
import SEO from '../components/common/SEO';
import { apiService } from '../services/api';
import { CheckCircle, Loader2 } from 'lucide-react';

const VendorOnboarding = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    businessName: '',
    ownerName: '',
    email: '',
    phone: '',
    city: '',
    state: '',
    address: '',
    licenseNumber: '',
    services: [],
    experience: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const availableServices = [
    'Stamp Papers',
    'Notarization',
    'Document Typing',
    'Legal Drafting',
    'Printing',
    'Legal Consultation',
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleServiceToggle = (service) => {
    const newServices = formData.services.includes(service)
      ? formData.services.filter((s) => s !== service)
      : [...formData.services, service];
    setFormData({ ...formData, services: newServices });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await apiService.submitVendorApplication(formData);
      if (res.data.success) {
        setSuccess(true);
      }
    } catch (error) {
      console.error('Error submitting application:', error);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <>
      <SEO
        title="Become a StamPaper Vendor | Partner with Us"
        description="Join India's leading stamp paper marketplace. Earn additional income by providing legal documentation services to verified clients."
        keywords="become stamp paper vendor, vendor registration, legal services partnership"
      />

      <section className="bg-primary-900 text-white py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Become a Vendor</h1>
          <p className="text-primary-200 max-w-2xl">
            Join our network of verified vendors and grow your legal services business.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-custom max-w-4xl">
          {success ? (
            <div className="card p-12 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-primary-900 mb-4">Application Submitted!</h2>
              <p className="text-gray-600 mb-6">
                Thank you for your interest in becoming a StamPaper vendor. Our team will review your application
                and contact you within 2-3 business days.
              </p>
              <button
                onClick={() => window.location.href = '/'}
                className="btn btn-primary"
              >
                Back to Home
              </button>
            </div>
          ) : (
            <div className="card p-8">
              {/* Progress Steps */}
              <div className="flex justify-between mb-8">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`flex-1 ${s !== 3 ? 'border-r-2' : ''} ${
                      s <= step ? 'border-primary-600' : 'border-gray-300'
                    }`}
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          s <= step ? 'bg-primary-600 text-white' : 'bg-gray-300 text-gray-600'
                        }`}
                      >
                        {s}
                      </div>
                      <span className="text-xs mt-2 text-gray-600">
                        {s === 1 ? 'Basic Info' : s === 2 ? 'Business Details' : 'Services'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSubmit}>
                {/* Step 1: Basic Information */}
                {step === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-primary-900 mb-4">Basic Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Business Name *</label>
                        <input
                          type="text"
                          name="businessName"
                          value={formData.businessName}
                          onChange={handleChange}
                          required
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Owner Name *</label>
                        <input
                          type="text"
                          name="ownerName"
                          value={formData.ownerName}
                          onChange={handleChange}
                          required
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="input-field"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Business Details */}
                {step === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-primary-900 mb-4">Business Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          required
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          required
                          className="input-field"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Business Address *</label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        rows="3"
                        className="input-field resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">License Number *</label>
                      <input
                        type="text"
                        name="licenseNumber"
                        value={formData.licenseNumber}
                        onChange={handleChange}
                        required
                        className="input-field"
                      />
                    </div>
                  </div>
                )}

                {/* Step 3: Services */}
                {step === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-primary-900 mb-4">Services Offered</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">Select Services *</label>
                      <div className="grid grid-cols-2 gap-3">
                        {availableServices.map((service) => (
                          <label key={service} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={formData.services.includes(service)}
                              onChange={() => handleServiceToggle(service)}
                              className="w-4 h-4 text-primary-600 rounded"
                            />
                            <span>{service}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Years of Experience *</label>
                      <select
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        required
                        className="input-field"
                      >
                        <option value="">Select experience</option>
                        <option value="0-1">Less than 1 year</option>
                        <option value="1-3">1-3 years</option>
                        <option value="3-5">3-5 years</option>
                        <option value="5+">5+ years</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                  {step > 1 && (
                    <button type="button" onClick={prevStep} className="btn btn-outline">
                      Previous
                    </button>
                  )}
                  {step < 3 ? (
                    <button type="button" onClick={nextStep} className="btn btn-primary ml-auto">
                      Next
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={loading || formData.services.length === 0}
                      className="btn btn-primary ml-auto disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        'Submit Application'
                      )}
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default VendorOnboarding;