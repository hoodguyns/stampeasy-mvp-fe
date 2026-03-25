
import { useState, useEffect } from 'react';
import { Download, TrendingUp } from 'lucide-react';
import axios from 'axios';
import SEO from '../components/common/SEO';

const API_BASE_URL = (import.meta as any).env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export default function AdminAnalytics() {
  const [events, setEvents] = useState<any[]>([]);
  const [summary, setSummary] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    loadAnalytics();
  }, [filter]);

  const loadAnalytics = async () => {
    try {
      const params = filter ? `?event=${filter}` : '';
      const response = await axios.get(`${API_BASE_URL}/analytics${params}`);
      setEvents(response.data.events);
      setSummary(response.data.summary);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadCSV = () => {
    const csv = [
      ['Event', 'Timestamp', 'URL', 'Payload'],
      ...events.map(e => [
        e.event,
        e.timestamp,
        e.url,
        JSON.stringify(e.payload)
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics_${new Date().toISOString()}.csv`;
    a.click();
  };

  return (
    <>
      <SEO
        title="Analytics Dashboard | StamPaper Admin"
        description="View platform analytics and user insights"
        keywords="analytics, admin dashboard, insights"
        schema=""
      />

      <section className="py-12 bg-gray-50 min-h-screen">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-primary-900">Analytics Dashboard</h1>
            <button onClick={downloadCSV} className="btn btn-primary">
              <Download className="w-5 h-5" />
              Download CSV
            </button>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {Object.entries(summary).map(([event, count]) => (
              <div key={event} className="card p-6">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="w-6 h-6 text-primary-600" />
                  <span className="text-2xl font-bold">{count as number}</span>
                </div>
                <p className="text-gray-600 text-sm capitalize">{event.replace('_', ' ')}</p>
              </div>
            ))}
          </div>

          {/* Events Table */}
          <div className="card p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Event Log</h3>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="input-field w-48"
              >
                <option value="">All Events</option>
                <option value="search">Search</option>
                <option value="vendor_click">Vendor Click</option>
                <option value="signup">Signup</option>
                <option value="checkout_success">Checkout Success</option>
              </select>
            </div>

            {loading ? (
              <div className="text-center py-12">Loading...</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3">Event</th>
                      <th className="text-left p-3">Timestamp</th>
                      <th className="text-left p-3">URL</th>
                      <th className="text-left p-3">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map((event) => (
                      <tr key={event.id} className="border-b hover:bg-gray-50">
                        <td className="p-3">{event.event}</td>
                        <td className="p-3 text-sm text-gray-600">
                          {new Date(event.timestamp).toLocaleString()}
                        </td>
                        <td className="p-3 text-sm text-gray-600">{event.url}</td>
                        <td className="p-3 text-sm">
                          {JSON.stringify(event.payload).substring(0, 50)}...
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}