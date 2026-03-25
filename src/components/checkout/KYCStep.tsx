
import { useState } from 'react';
import { Upload, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = (import.meta as any).env.VITE_API_BASE_URL || 'http://localhost:3000/api';

interface KYCStepProps {
  onComplete: (kycData: any) => void;
  userId: string;
}

export default function KYCStep({ onComplete, userId }: KYCStepProps) {
  const [formData, setFormData] = useState({
    panNumber: '',
    aadhaarNumber: '',
    identityProof: null as File | null,
    addressProof: null as File | null
  });
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'verifying' | 'verified' | 'rejected'>('idle');
  const [error, setError] = useState('');

  const handleFileChange = (field: 'identityProof' | 'addressProof') => (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, [field]: e.target.files[0] });
    }
  };

  const uploadFile = async (file: File): Promise<string> => {
    // Get upload URL
    const urlResponse = await axios.get(`${API_BASE_URL}/upload-url?filename=${file.name}`);
    const { uploadUrl, filename } = urlResponse.data;

    // Upload file
    const formData = new FormData();
    formData.append('file', file);
    await axios.put(`${API_BASE_URL}${uploadUrl}`, formData);

    return `uploads/${filename}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    setError('');
    setStatus('verifying');

    try {
      // Upload files
      const identityProofPath = formData.identityProof 
        ? await uploadFile(formData.identityProof)
        : '';
      const addressProofPath = formData.addressProof 
        ? await uploadFile(formData.addressProof)
        : '';

      // Submit KYC
      const response = await axios.post(`${API_BASE_URL}/kyc/verify`, {
        userId,
        documents: {
          identity_proof: identityProofPath,
          address_proof: addressProofPath
        },
        panNumber: formData.panNumber,
        aadhaarNumber: formData.aadhaarNumber
      });

      if (response.data.status === 'verified') {
        setStatus('verified');
        setTimeout(() => {
          onComplete(response.data);
        }, 1500);
      } else {
        setStatus('rejected');
        setError('KYC verification failed. Please check your documents and try again.');
      }
    } catch (err: any) {
      setStatus('rejected');
      setError(err.response?.data?.error || 'Failed to submit KYC. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  if (status === 'verified') {
    return (
      <div className="text-center py-12">
        <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-green-900 mb-2">KYC Verified!</h3>
        <p className="text-gray-600">Your identity has been verified successfully.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
        <div className="flex">
          <AlertCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-blue-900">KYC Verification Required</h4>
            <p className="text-sm text-blue-800 mt-1">
              For orders above ₹50,000, we require identity verification for security and compliance.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* PAN Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            PAN Number *
          </label>
          <input
            type="text"
            value={formData.panNumber}
            onChange={(e) => setFormData({ ...formData, panNumber: e.target.value.toUpperCase() })}
            placeholder="ABCDE1234F"
            pattern="^[A-Z]{5}[0-9]{4}[A-Z]{1}$"
            required
            className="input-field"
          />
          <p className="text-xs text-gray-500 mt-1">Format: 5 letters, 4 digits, 1 letter</p>
        </div>

        {/* Aadhaar Number (Optional) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Aadhaar Number (Optional)
          </label>
          <input
            type="text"
            value={formData.aadhaarNumber}
            onChange={(e) => setFormData({ ...formData, aadhaarNumber: e.target.value.replace(/\s/g, '') })}
            placeholder="1234 5678 9012"
            pattern="^[0-9]{12}$"
            className="input-field"
          />
        </div>

        {/* Identity Proof Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Identity Proof (PAN Card / Aadhaar / Passport) *
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-400 transition">
            <input
              type="file"
              onChange={handleFileChange('identityProof')}
              accept="image/*,application/pdf"
              required
              className="hidden"
              id="identity-proof"
            />
            <label htmlFor="identity-proof" className="cursor-pointer">
              {formData.identityProof ? (
                <div className="flex items-center justify-center gap-2 text-green-600">
                  <FileText className="w-5 h-5" />
                  <span>{formData.identityProof.name}</span>
                </div>
              ) : (
                <>
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Click to upload identity proof</p>
                  <p className="text-xs text-gray-500 mt-1">PDF or Image (Max 5MB)</p>
                </>
              )}
            </label>
          </div>
        </div>

        {/* Address Proof Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Address Proof (Utility Bill / Bank Statement) *
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-400 transition">
            <input
              type="file"
              onChange={handleFileChange('addressProof')}
              accept="image/*,application/pdf"
              required
              className="hidden"
              id="address-proof"
            />
            <label htmlFor="address-proof" className="cursor-pointer">
              {formData.addressProof ? (
                <div className="flex items-center justify-center gap-2 text-green-600">
                  <FileText className="w-5 h-5" />
                  <span>{formData.addressProof.name}</span>
                </div>
              ) : (
                <>
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Click to upload address proof</p>
                  <p className="text-xs text-gray-500 mt-1">PDF or Image (Max 5MB)</p>
                </>
              )}
            </label>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={uploading}
          className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? 'Verifying...' : 'Submit KYC'}
        </button>
      </form>
    </div>
  );
}