import { Star, MapPin, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const VendorCard = ({ vendor }) => {
  return (
    <div className="card p-6 hover:shadow-xl transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-primary-900 mb-2">{vendor.name}</h3>
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <MapPin className="w-4 h-4" />
            <span>{vendor.city}, {vendor.state}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="w-4 h-4" />
            <span>Delivery: {vendor.deliveryTime}</span>
          </div>
        </div>
        {vendor.verified && (
          <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <CheckCircle className="w-3 h-3" />
            Verified
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(vendor.rating)
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          ))}
        </div>
        <span className="text-sm font-medium">{vendor.rating}</span>
        <span className="text-sm text-gray-500">({vendor.reviews} reviews)</span>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">Services:</h4>
        <div className="flex flex-wrap gap-2">
          {vendor.services.map((service, index) => (
            <span
              key={index}
              className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-xs"
            >
              {service}
            </span>
          ))}
        </div>
      </div>

      <div className="border-t pt-4 flex justify-between items-center">
        <div>
          <p className="text-xs text-gray-500">Service Fee</p>
          <p className="text-lg font-bold text-primary-600">₹{vendor.pricing.serviceFee}</p>
        </div>
        <Link to={`/vendors/${vendor.id}`} className="btn btn-primary">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default VendorCard;