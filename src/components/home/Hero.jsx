import { Link } from 'react-router-dom';
import { Zap, CheckCircle, Scale } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container-custom relative py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Get Legal Stamp Papers Delivered to Your Doorstep
          </h1>
          
          <h2 className="text-xl md:text-2xl text-primary-200 mb-8 font-light">
            Instant. Authentic. Pan-India Delivery.
          </h2>

          <p className="text-lg text-primary-100 mb-10 max-w-2xl mx-auto">
            No more running to courts and stamp vendors. Order from verified vendors, 
            get notarization done, and receive everything at your doorstep.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/vendors" className="btn btn-primary text-lg">
              Order Now
            </Link>
            <Link to="/pricing" className="btn btn-secondary text-lg">
              Check Pricing by State
            </Link>
          </div>

          {/* Feature Icons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-400 rounded-full flex items-center justify-center mb-4">
                <Zap className="w-8 h-8 text-primary-900" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Fast Delivery</h3>
              <p className="text-primary-200 text-sm">Within 24-48 hours</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-400 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-primary-900" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Government-Recognized</h3>
              <p className="text-primary-200 text-sm">100% Authentic</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary-400 rounded-full flex items-center justify-center mb-4">
                <Scale className="w-8 h-8 text-primary-900" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Legal Support</h3>
              <p className="text-primary-200 text-sm">Expert Guidance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#f8f5f0"/>
        </svg>
      </div>
    </section>
  );
};

export default Hero;