import { FileText, Home, Briefcase, Scale } from 'lucide-react';

const StampPaperTypes = () => {
  const types = [
    {
      icon: <Home className="w-12 h-12" />,
      title: 'Property & Real Estate',
      documents: [
        'Lease and rental agreements',
        'Leave and licence agreements',
        'Agreements for sale',
        'Powers of attorney',
      ],
      price: 'From ₹100',
    },
    {
      icon: <Briefcase className="w-12 h-12" />,
      title: 'Business & Commercial',
      documents: [
        'Non-disclosure agreements',
        'Vendor agreements',
        'Partnership deeds',
        'Investment agreements',
      ],
      price: 'From ₹500',
    },
    {
      icon: <FileText className="w-12 h-12" />,
      title: 'Personal & Statutory',
      documents: [
        'Affidavits',
        'Indemnity bonds',
        'Loan documents',
        'Employment contracts',
      ],
      price: 'From ₹50',
    },
    {
      icon: <Scale className="w-12 h-12" />,
      title: 'Legal & Court',
      documents: [
        'Court affidavits',
        'Notarized documents',
        'Legal declarations',
        'Sworn statements',
      ],
      price: 'From ₹100',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-primary-100">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="section-title">Key Legal Documents Requiring Stamp Paper</h2>
          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            Stamp papers form the legal foundation for a wide range of personal, commercial, and corporate transactions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {types.map((type, index) => (
            <div key={index} className="card p-6 hover:scale-105 transition-transform">
              <div className="w-20 h-20 bg-primary-200 rounded-full flex items-center justify-center mb-4 text-primary-700">
                {type.icon}
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-4">{type.title}</h3>
              <ul className="space-y-2 mb-6">
                {type.documents.map((doc, i) => (
                  <li key={i} className="text-sm text-gray-600 flex items-start">
                    <span className="text-primary-500 mr-2">•</span>
                    {doc}
                  </li>
                ))}
              </ul>
              <div className="text-primary-600 font-bold text-lg">{type.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StampPaperTypes;