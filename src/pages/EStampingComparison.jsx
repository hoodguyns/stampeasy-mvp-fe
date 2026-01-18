import SEO from '../components/common/SEO';
import { CheckCircle, X } from 'lucide-react';

const EStampingComparison = () => {
  const comparisonPoints = [
    {
      feature: 'State Coverage',
      estamping: 'Limited to certain states',
      stampaper: 'All states covered',
      advantage: 'stampaper',
    },
    {
      feature: 'Additional Services',
      estamping: 'Only stamp duty payment',
      stampaper: 'Typing, notarization, printing, legal drafting',
      advantage: 'stampaper',
    },
    {
      feature: 'Human Expertise',
      estamping: 'Automated process only',
      stampaper: 'Expert vendor guidance',
      advantage: 'stampaper',
    },
    {
      feature: 'Physical Execution',
      estamping: 'Digital only',
      stampaper: 'Physical + Digital options',
      advantage: 'stampaper',
    },
    {
      feature: 'Bulk Orders',
      estamping: 'Limited support',
      stampaper: 'Enterprise-ready workflows',
      advantage: 'stampaper',
    },
    {
      feature: 'Processing Speed',
      estamping: 'Instant online',
      stampaper: '24-48 hours with delivery',
      advantage: 'estamping',
    },
  ];

  return (
    <>
      <SEO
        title="StamPaper vs e-Stamping - Which is Better? | Comparison Guide"
        description="Compare StamPaper with e-Stamping. Understand the benefits of our comprehensive legal documentation platform vs traditional e-stamping services."
        keywords="estamping vs stamp paper, legal documentation comparison, stamp paper benefits"
      />

      <section className="bg-primary-900 text-white py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Why Many Users Prefer StamPaper Over e-Stamping</h1>
          <p className="text-primary-200 max-w-3xl">
            We don't replace e-Stamping – we offer a more comprehensive solution for users who need end-to-end execution, not just duty payment.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-custom max-w-6xl">
          {/* Comparison Table */}
          <div className="card overflow-hidden mb-12">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-primary-100">
                    <th className="text-left p-4 font-bold text-primary-900">Feature</th>
                    <th className="text-center p-4 font-bold text-primary-900">e-Stamping</th>
                    <th className="text-center p-4 font-bold text-primary-900">StamPaper</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonPoints.map((point, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="p-4 font-medium text-gray-900">{point.feature}</td>
                      <td className={`p-4 text-center ${point.advantage === 'estamping' ? 'bg-green-50' : ''}`}>
                        {point.estamping}
                      </td>
                      <td className={`p-4 text-center ${point.advantage === 'stampaper' ? 'bg-green-50 font-semibold' : ''}`}>
                        {point.stampaper}
                        {point.advantage === 'stampaper' && (
                          <CheckCircle className="inline-block w-5 h-5 ml-2 text-green-600" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Key Points */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card p-6">
              <h3 className="text-xl font-bold text-primary-900 mb-4">What e-Stamping Does Well</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Instant online processing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Digital record keeping</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Reduced physical paperwork</span>
                </li>
              </ul>
            </div>

            <div className="card p-6">
              <h3 className="text-xl font-bold text-primary-900 mb-4">Where StamPaper Excels</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">End-to-end documentation service</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Expert vendor guidance</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Physical + digital flexibility</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">All states coverage</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default EStampingComparison;