import { Star } from 'lucide-react';
import { testimonials } from '../../services/mockData';

const Testimonials = () => {
  return (
    <section className="py-16 md:py-24 bg-primary-900 text-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Users Say</h2>
          <p className="text-primary-200 max-w-2xl mx-auto">
            Join thousands of satisfied customers and vendors who trust StamPaper for their legal documentation needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary-400 text-primary-400" />
                ))}
              </div>
              <p className="text-primary-100 italic mb-6">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-400 rounded-full flex items-center justify-center">
                  <span className="text-primary-900 font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-primary-300">
                    {testimonial.role} {testimonial.location && `• ${testimonial.location}`}
                    {testimonial.duration && ` • ${testimonial.duration}`}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;