import { CheckCircle } from 'lucide-react';

const WhyChooseUs = () => {
  const points = [
    'Wider applicability across states and use cases',
    'End-to-end execution, not just duty payment',
    'Human oversight in compliance-sensitive processes',
    'Flexibility for enterprise and bulk requirements',
    'Physical execution still matters for many institutions',
    'Choice, accountability, and service quality',
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">Why Many Users Prefer This Over e-Stamping</h2>
            <p className="text-gray-600 mt-4">
              We offer a more comprehensive and execution-focused alternative for users who require certainty,
              service support, and compliance beyond stamp duty payment alone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {points.map((point, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">{point}</p>
              </div>
            ))}
          </div>

          <div className="bg-primary-50 border-l-4 border-primary-500 p-6 rounded-r-lg">
            <h3 className="font-bold text-primary-900 mb-2">A Complementary Approach, Not a Replacement</h3>
            <p className="text-gray-700">
              We don't position our platform as a replacement for e-Stamping. Instead, by combining technology,
              verified vendors, and local legal understanding, we enable documentation that works in real-world conditions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;