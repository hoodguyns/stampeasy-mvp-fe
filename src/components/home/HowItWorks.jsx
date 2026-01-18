import { FileSearch, Users, Settings, CheckCircle, Truck } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      icon: <FileSearch className="w-8 h-8" />,
      title: 'Define Your Requirement',
      description: 'Select the state, stamp paper value, and intended purpose of the document.',
    },
    {
      number: 2,
      icon: <Users className="w-8 h-8" />,
      title: 'Access Verified Vendors',
      description: 'Review authorized vendors offering stamp papers and associated services with pricing.',
    },
    {
      number: 3,
      icon: <Settings className="w-8 h-8" />,
      title: 'Customize Your Order',
      description: 'Add optional services such as document typing, notarization, or printing.',
    },
    {
      number: 4,
      icon: <CheckCircle className="w-8 h-8" />,
      title: 'Confirm and Track',
      description: 'Place your order and monitor progress through a transparent, trackable workflow.',
    },
    {
      number: 5,
      icon: <Truck className="w-8 h-8" />,
      title: 'Secure Delivery',
      description: 'Receive your stamp paper and completed documentation at your specified location.',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-primary-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="section-title">How It Works</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Our platform is designed for clarity and ease, without compromising on legal rigor.
          </p>
        </div>

        <div className="relative">
          {/* Connection Line for Desktop */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-primary-200" style={{ width: '80%', margin: '0 auto' }}></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative">
            {steps.map((step) => (
              <div key={step.number} className="flex flex-col items-center text-center">
                {/* Step Number Circle */}
                <div className="relative z-10 w-20 h-20 bg-primary-900 rounded-full flex items-center justify-center mb-6 shadow-lg">
                  <span className="text-3xl font-bold text-white">{step.number}</span>
                </div>

                {/* Icon */}
                <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mb-4 text-primary-600">
                  {step.icon}
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-primary-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Each step is designed to minimize friction while ensuring accuracy and compliance.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;