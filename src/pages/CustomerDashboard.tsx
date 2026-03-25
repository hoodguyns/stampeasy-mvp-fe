
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import SEO from '../components/common/SEO';
import { ShoppingBag, Package, CheckCircle } from 'lucide-react';

export default function CustomerDashboard() {
  const { user } = useAuth();
  const orders: any[] = [];

  return (
    <>
      <SEO
        title="Dashboard | StamPaper"
        description="View your orders, track deliveries, and manage your account"
        keywords="customer dashboard, my orders, track order"
        schema=""
      />

      <section className="py-12 bg-gray-50 min-h-screen">
        <div className="container-custom">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary-900 mb-2">My Dashboard</h1>
            <p className="text-gray-600">Welcome back, {user?.name}!</p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Link to="/vendors" className="card p-6 hover:shadow-xl transition">
              <ShoppingBag className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="text-lg font-semibold text-primary-900 mb-2">Browse Vendors</h3>
              <p className="text-gray-600 text-sm">Find verified stamp paper vendors</p>
            </Link>

            <Link to="/pricing" className="card p-6 hover:shadow-xl transition">
              <Package className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="text-lg font-semibold text-primary-900 mb-2">Check Pricing</h3>
              <p className="text-gray-600 text-sm">View state-wise pricing</p>
            </Link>

            <Link to="/legal-guide" className="card p-6 hover:shadow-xl transition">
              <CheckCircle className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="text-lg font-semibold text-primary-900 mb-2">Legal Guide</h3>
              <p className="text-gray-600 text-sm">Learn about stamp papers</p>
            </Link>
          </div>

          {/* Orders */}
          <div className="card p-6">
            <h3 className="text-xl font-bold text-primary-900 mb-4">My Orders</h3>
            {orders.length === 0 ? (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">You haven't placed any orders yet</p>
                <Link to="/vendors" className="btn btn-primary">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">Order #{order.id}</p>
                        <p className="text-sm text-gray-600">{order.date}</p>
                      </div>
                      <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm">
                        {order.status}
                      </span>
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