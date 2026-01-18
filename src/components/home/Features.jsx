import { ShoppingBag, Users, TrendingUp, Shield, Clock, MapPin } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <ShoppingBag className="w-8 h-8" />,
      title: 'Vendor-Led Marketplace',
      description: 'Browse and choose from verified local vendors in your city with transparent pricing and services.',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Authorized Sourcing',
      description: 'All stamp papers are legally sourced and compliant with state-specific stamp duty laws.',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Integrated Services',
      description: 'Get notarization, document typing, printing, and legal drafting all in one place.',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Enterprise-Ready',
      description: 'Bulk ordering and recurring workflows for businesses and legal firms.',
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Fast Delivery',
      description: 'Same-day or next-day delivery in most metro cities. Track your order in real-time.',
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'Pan-India Coverage',
      description: 'Available across all major cities and states in India with growing network.',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="section-title">Why Choose StamPaper?</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We're built for organizations and individuals who value certainty, efficiency, and trust in legal documentation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border-2 border-gray-100 hover:border-primary-400 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4 text-primary-600 group-hover:bg-primary-400 group-hover:text-white transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;