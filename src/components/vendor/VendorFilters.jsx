import { useState, useEffect } from 'react';
import { apiService } from '../../services/api';

const VendorFilters = ({ onFilterChange }) => {
  const [states, setStates] = useState([]);
  const [filters, setFilters] = useState({
    state: '',
    services: [],
  });

  const availableServices = [
    'Stamp Papers',
    'Notarization',
    'Document Typing',
    'Legal Drafting',
    'Printing',
    'Legal Consultation',
  ];

  useEffect(() => {
    loadStates();
  }, []);

  const loadStates = async () => {
    try {
      const res = await apiService.getStates();
      setStates(res.data);
    } catch (error) {
      console.error('Error loading states:', error);
    }
  };

  const handleStateChange = (e) => {
    const newFilters = { ...filters, state: e.target.value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleServiceToggle = (service) => {
    const newServices = filters.services.includes(service)
      ? filters.services.filter((s) => s !== service)
      : [...filters.services, service];
    const newFilters = { ...filters, services: newServices };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const emptyFilters = { state: '', services: [] };
    setFilters(emptyFilters);
    onFilterChange(emptyFilters);
  };

  return (
    <div className="card p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-primary-900">Filters</h3>
        <button
          onClick={clearFilters}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          Clear All
        </button>
      </div>

      {/* State Filter */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">State</label>
        <select
          value={filters.state}
          onChange={handleStateChange}
          className="input-field"
        >
          <option value="">All States</option>
          {states.map((state) => (
            <option key={state.id} value={state.id}>
              {state.name}
            </option>
          ))}
        </select>
      </div>

      {/* Services Filter */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">Services</label>
        <div className="space-y-2">
          {availableServices.map((service) => (
            <label key={service} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.services.includes(service)}
                onChange={() => handleServiceToggle(service)}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700">{service}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VendorFilters;