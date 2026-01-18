import { useState, useEffect } from 'react';
import SEO from '../components/common/SEO';
import { apiService } from '../services/api';
import { Loader2 } from 'lucide-react';

const Pricing = () => {
  const [selectedState, setSelectedState] = useState('maharashtra');
  const [pricing, setPricing] = useState([]);
  const [loading, setLoading] = useState(true);

  const states = [
    { id: 'maharashtra', name: 'Maharashtra' },
    { id: 'delhi', name: 'Delhi NCR' },
    { id: 'karnataka', name: 'Karnataka' },
    { id: 'tamil-nadu', name: 'Tamil Nadu' },
  ];

  useEffect(() => {
    loadPricing();
  }, [selectedState]);

  const loadPricing = async () => {
    setLoading(true);
    try {
      const res = await apiService.getPricingByState(selectedState);
      setPricing(res.data);
    } catch (error) {
      console.error('Error loading pricing:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="State-wise Stamp Paper Pricing | StamPaper India"
        description="Compare stamp paper prices across Indian states. Transparent pricing with breakdown of government stamp duty, service fees, and delivery charges."
        keywords="stamp paper prices, stamp duty rates, legal document pricing India"
      />

      {/* Hero */}
      <section className="bg-primary-900 text-white py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Transparent Pricing</h1>
          <p className="text-primary-200 max-w-2xl">
            Compare stamp paper pricing across states. All prices include government stamp duty, service fees, and delivery charges.
          </p>
        </div>
      </section>

      {/* Pricing Content */}
      <section className="py-12">
        <div className="container-custom">
          {/* State Tabs */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-white rounded-lg shadow-md overflow-hidden">
              {states.map((state) => (
                <button
                  key={state.id}
                  onClick={() => setSelectedState(state.id)}
                  className={`px-6 py-3 font-medium transition ${
                    selectedState === state.id
                      ? 'bg-primary-900 text-white'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {state.name}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing Table */}
          <div className="card p-8">
            <h2 className="text-2xl font-bold text-primary-900 mb-6">
              {states.find((s) => s.id === selectedState)?.name} Stamp Paper Pricing
            </h2>

            {loading ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-primary-100 border-b-2 border-primary-200">
                      <th className="text-left p-4 text-primary-900 font-semibold">Document Type</th>
                      <th className="text-right p-4 text-primary-900 font-semibold">Government Stamp Duty</th>
                      <th className="text-right p-4 text-primary-900 font-semibold">Service Fee</th>
                      <th className="text-right p-4 text-primary-900 font-semibold">Delivery Charge</th>
                      <th className="text-right p-4 text-primary-900 font-semibold">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pricing.map((item, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="p-4 text-gray-900 font-medium">{item.documentType}</td>
                        <td className="p-4 text-right text-gray-700">₹{item.stampDuty.toLocaleString()}</td>
                        <td className="p-4 text-right text-gray-700">₹{item.serviceFee.toLocaleString()}</td>
                        <td className="p-4 text-right text-gray-700">₹{item.deliveryCharge}</td>
                        <td className="p-4 text-right font-bold text-primary-600">₹{item.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r">
              <p className="text-sm text-yellow-800">
                <strong>Note:</strong> Prices may vary based on property value, document complexity, and vendor. 
                This is an indicative pricing guide. Final pricing will be confirmed by the selected vendor.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Pricing;