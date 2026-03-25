
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import StatusBadge from '../components/vendor/StatusBadge';
import SEO from '../components/common/SEO';
import { Package, TrendingUp, Clock, CheckCircle } from 'lucide-react';

export default function VendorDashboard() {
  const { user } = useAuth();
  const [vendorData, setVendorData] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      // In production, fetch actual vendor data
      setVendorData({
        status: 'verified',
        businessName: 'Mumbai Legal Services',
        totalOrders: 45,
        pendingOrders: 3,
        completedOrders: 42,
        totalEarnings: 125000
      });
      setOrders([]);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>;
  }

  return (
    <>
      <SEO
        title="Vendor Dashboard | StamPaper"
        description="Manage your vendor profile, orders, and earnings on StamPaper"
        keywords="vendor dashboard, manage orders, vendor earnings"
        schema=""
      />

      <section className="py-12 bg-gray-50 min-h-screen">
        <div className="container-custom">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary-900 mb-2">Vendor Dashboard</h1>
            <p className="text-gray-600">Welcome back, {user?.name}!</p>
          </div>

          {/* Status Card */}
          <div className="card p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Verification Status</h3>
                <StatusBadge status={vendorData?.status || 'pending'} size="lg" />
              </div>
              {vendorData?.status === 'pending_onboarding' && (
                <Link to="/vendor/onboard" className="btn btn-primary">
                  Complete Onboarding
                </Link>
              )}
            </div>
            {vendorData?.status === 'pending_verification' && (
              <div className="mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-500">
                <p className="text-yellow-900">
                  Your application is under review. We'll notify you within 2-3 business days.
                </p>
              </div>
            )}
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <Package className="w-8 h-8 text-primary-600" />
                <span className="text-2xl font-bold text-primary-900">{vendorData?.totalOrders || 0}</span>
              </div>
              <p className="text-gray-600">Total Orders</p>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <Clock className="w-8 h-8 text-orange-600" />
                <span className="text-2xl font-bold text-orange-900">{vendorData?.pendingOrders || 0}</span>
              </div>
              <p className="text-gray-600">Pending Orders</p>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
                <span className="text-2xl font-bold text-green-900">{vendorData?.completedOrders || 0}</span>
              </div>
              <p className="text-gray-600">Completed</p>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <TrendingUp className="w-8 h-8 text-blue-600" />
                <span className="text-2xl font-bold text-blue-900">₹{(vendorData?.totalEarnings || 0).toLocaleString()}</span>
              </div>
              <p className="text-gray-600">Total Earnings</p>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="card p-6">
            <h3 className="text-xl font-bold text-primary-900 mb-4">Recent Orders</h3>
            {orders.length === 0 ? (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">No orders yet</p>
                {vendorData?.status !== 'verified' && (
                  <p className="text-sm text-gray-500 mt-2">
                    Complete verification to start receiving orders
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">Order #{order.id}</p>
                        <p className="text-sm text-gray-600">{order.documentType}</p>
                      </div>
                      <span className="text-lg font-bold text-primary-600">₹{order.amount}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}