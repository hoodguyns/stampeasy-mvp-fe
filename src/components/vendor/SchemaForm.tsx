
import { useState } from 'react';
import { Upload, Eye, EyeOff } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = (import.meta as any).env.VITE_API_BASE_URL || 'http://localhost:3000/api';

interface SchemaField {
  key: string;
  label: string;
  type: string;
  required: boolean;
  placeholder?: string;
  options?: Array<{ value: string; label: string }>;
  validation?: any;
  masked?: boolean;
  accept?: string;
  maxSize?: number;
  description?: string;
}

interface SchemaFormProps {
  schema: SchemaField[];
  onSubmit: (data: any) => void;
  initialData?: any;
}

export default function SchemaForm({ schema, onSubmit, initialData = {} }: SchemaFormProps) {
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showMasked, setShowMasked] = useState<Record<string, boolean>>({});
  const [uploading, setUploading] = useState(false);

  const validateField = (field: SchemaField, value: any): string | null => {
    if (field.required && !value) {
      return `${field.label} is required`;
    }

    if (field.validation) {
      if (field.validation.pattern && typeof value === 'string') {
        const regex = new RegExp(field.validation.pattern);
        if (!regex.test(value)) {
          return `Invalid ${field.label} format`;
        }
      }

      if (field.validation.minLength && value.length < field.validation.minLength) {
        return `${field.label} must be at least ${field.validation.minLength} characters`;
      }

      if (field.validation.maxLength && value.length > field.validation.maxLength) {
        return `${field.label} must be less than ${field.validation.maxLength} characters`;
      }

      if (field.type === 'checkbox' && field.validation.minSelected) {
        if (!Array.isArray(value) || value.length < field.validation.minSelected) {
          return `Please select at least ${field.validation.minSelected} option(s)`;
        }
      }
    }

    return null;
  };

  const handleChange = (field: SchemaField, value: any) => {
    setFormData({ ...formData, [field.key]: value });
    const error = validateField(field, value);
    setErrors({ ...errors, [field.key]: error || '' });
  };

  const handleFileUpload = async (field: SchemaField, file: File) => {
    setUploading(true);
    try {
      // Get upload URL
      const urlResponse = await axios.get(`${API_BASE_URL}/upload-url?filename=${file.name}`);
      const { uploadUrl, filename } = urlResponse.data;

      // Upload file
      const formDataObj = new FormData();
      formDataObj.append('file', file);
      await axios.put(`${API_BASE_URL}${uploadUrl}`, formDataObj);

      // Update form data with file path
      handleChange(field, `uploads/${filename}`);
    } catch (error) {
      console.error('Upload error:', error);
      setErrors({ ...errors, [field.key]: 'Failed to upload file' });
    } finally {
      setUploading(false);
    }
  };

  const handleCheckboxChange = (field: SchemaField, optionValue: string, checked: boolean) => {
    const currentValues = formData[field.key] || [];
    const newValues = checked
      ? [...currentValues, optionValue]
      : currentValues.filter((v: string) => v !== optionValue);
    handleChange(field, newValues);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const newErrors: Record<string, string> = {};
    schema.forEach(field => {
      const error = validateField(field, formData[field.key]);
      if (error) newErrors[field.key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);
  };

  const renderField = (field: SchemaField) => {
    const value = formData[field.key] || '';
    const error = errors[field.key];

    switch (field.type) {
      case 'text':
      case 'email':
      case 'tel':
        return (
          <div key={field.key} className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </label>
            <div className="relative">
              <input
                type={field.masked && !showMasked[field.key] ? 'password' : field.type}
                value={value}
                onChange={(e) => handleChange(field, e.target.value)}
                placeholder={field.placeholder}
                required={field.required}
                className={`input-field ${error ? 'border-red-500' : ''}`}
              />
              {field.masked && (
                <button
                  type="button"
                  onClick={() => setShowMasked({ ...showMasked, [field.key]: !showMasked[field.key] })}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                >
                  {showMasked[field.key] ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              )}
            </div>
            {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
          </div>
        );

      case 'textarea':
        return (
          <div key={field.key}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </label>
            <textarea
              value={value}
              onChange={(e) => handleChange(field, e.target.value)}
              placeholder={field.placeholder}
              required={field.required}
              rows={4}
              className={`input-field resize-none ${error ? 'border-red-500' : ''}`}
            />
            {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
          </div>
        );

      case 'select':
        return (
          <div key={field.key}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </label>
            <select
              value={value}
              onChange={(e) => handleChange(field, e.target.value)}
              required={field.required}
              className={`input-field ${error ? 'border-red-500' : ''}`}
            >
              <option value="">Select {field.label}</option>
              {field.options?.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
          </div>
        );

      case 'checkbox':
        return (
          <div key={field.key}>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </label>
            <div className="space-y-2">
              {field.options?.map(option => (
                <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={(value || []).includes(option.value)}
                    onChange={(e) => handleCheckboxChange(field, option.value, e.target.checked)}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700">{option.label}</span>
                </label>
              ))}
            </div>
            {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
          </div>
        );

      case 'file':
        return (
          <div key={field.key}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-primary-400 transition">
              <input
                type="file"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleFileUpload(field, e.target.files[0]);
                  }
                }}
                accept={field.accept}
                required={field.required}
                className="hidden"
                id={field.key}
              />
              <label htmlFor={field.key} className="cursor-pointer">
                {value ? (
                  <p className="text-sm text-green-600">✓ File uploaded</p>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Click to upload</p>
                  </>
                )}
              </label>
            </div>
            {field.description && (
              <p className="text-xs text-gray-500 mt-1">{field.description}</p>
            )}
            {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {schema.map(field => renderField(field))}
      
      <button
        type="submit"
        disabled={uploading}
        className="btn btn-primary w-full disabled:opacity-50"
      >
        {uploading ? 'Uploading...' : 'Submit'}
      </button>
    </form>
  );
}