import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import VendorCard from '../components/vendor/VendorCard';
import VendorFilters from '../components/vendor/VendorFilters';
import SEO from '../components/common/SEO';
import { apiService } from '../services/api';
import { Loader2 } from 'lucide-react';

const VendorMarketplace = () => {
  const [searchParams] = useSearchParams();
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    state: searchParams.get('state') || '',
    services: [],
  });

  useEffect(() => {
    loadVendors();
  }, [filters]);

  const loadVendors = async () => {
    setLoading(true);
    try {
      const res = await apiService.getVendors(filters);
      setVendors(res.data);
    } catch (error) {
      console.error('Error loading vendors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <>
      <SEO
        title="Find Verified Stamp Paper Vendors Near You | StamPaper"
        description="Browse and compare verified stamp paper vendors across India. Get competitive pricing, fast delivery, and additional services like notarization and document typing."
        keywords="stamp paper vendors, notary services, legal document vendors, stamp paper delivery"
      />

      {/* Hero Section */}
      <section className="bg-primary-900 text-white py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Find Verified Vendors</h1>
          <p className="text-primary-200 max-w-2xl">
            Browse our network of KYC-verified stamp paper vendors offering authentic documents and additional legal services.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className="lg:col-span-1">
              <VendorFilters onFilterChange={handleFilterChange} />
            </div>

            {/* Vendor Grid */}
            <div className="lg:col-span-3">
              {loading ? (
                <div className="flex items-center justify-center h-64">
                  <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
                </div>
              ) : vendors.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-600 text-lg">No vendors found matching your criteria.</p>
                  <p className="text-gray-500 mt-2">Try adjusting your filters.</p>
                </div>
              ) : (
                <>
                  <div className="mb-6">
                    <p className="text-gray-600">
                      Found <span className="font-semibold">{vendors.length}</span> vendor{vendors.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {vendors.map((vendor) => (
                      <VendorCard key={vendor.id} vendor={vendor} />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default VendorMarketplace;