import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, FileText, Search } from 'lucide-react';
import { apiService } from '../../services/api';

const SearchForm = () => {
  const navigate = useNavigate();
  const [states, setStates] = useState([]);
  const [documentTypes, setDocumentTypes] = useState([]);
  const [formData, setFormData] = useState({
    state: '',
    documentType: '',
  });

  useEffect(() => {
    loadOptions();
  }, []);

  const loadOptions = async () => {
    try {
      const [statesRes, docTypesRes] = await Promise.all([
        apiService.getStates(),
        apiService.getDocumentTypes(),
      ]);
      setStates(statesRes.data);
      setDocumentTypes(docTypesRes.data);
    } catch (error) {
      console.error('Error loading options:', error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Navigate to vendors page with search params
    const params = new URLSearchParams();
    if (formData.state) params.append('state', formData.state);
    if (formData.documentType) params.append('docType', formData.documentType);
    navigate(`/vendors?${params.toString()}`);
  };

  return (
    <div className="container-custom -mt-16 relative z-10 mb-20">
      <div className="card p-6 md:p-8">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            {/* State Selection */}
            <div>
              <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
                Select State
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  id="state"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="input-field pl-10 appearance-none"
                  required
                >
                  <option value="">Choose your state</option>
                  {states.map((state) => (
                    <option key={state.id} value={state.id}>
                      {state.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Document Type Selection */}
            <div>
              <label htmlFor="documentType" className="block text-sm font-medium text-gray-700 mb-2">
                Document Type
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  id="documentType"
                  value={formData.documentType}
                  onChange={(e) => setFormData({ ...formData, documentType: e.target.value })}
                  className="input-field pl-10 appearance-none"
                  required
                >
                  <option value="">Choose document type</option>
                  {documentTypes.map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button type="submit" className="btn btn-primary w-full">
                <Search className="w-5 h-5" />
                Find Stamp Paper
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SearchForm;