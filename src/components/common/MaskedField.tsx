
import { useState } from 'react';
import { Eye, EyeOff, Info } from 'lucide-react';
import { maskPhone, maskEmail, maskBankAccount, maskAadhaar, maskPAN } from '../../utils/privacy';

interface MaskedFieldProps {
  value: string;
  type: 'phone' | 'email' | 'bank' | 'aadhaar' | 'pan';
  canUnmask?: boolean;
  tooltip?: string;
  className?: string;
}

export default function MaskedField({ 
  value, 
  type, 
  canUnmask = false, 
  tooltip,
  className = ''
}: MaskedFieldProps) {
  const [isUnmasked, setIsUnmasked] = useState(false);

  const getMaskedValue = () => {
    if (isUnmasked && canUnmask) return value;
    
    switch (type) {
      case 'phone':
        return maskPhone(value);
      case 'email':
        return maskEmail(value);
      case 'bank':
        return maskBankAccount(value);
      case 'aadhaar':
        return maskAadhaar(value);
      case 'pan':
        return maskPAN(value);
      default:
        return value;
    }
  };

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <span className="font-mono">{getMaskedValue()}</span>
      
      {canUnmask && (
        <button
          onClick={() => setIsUnmasked(!isUnmasked)}
          className="text-gray-500 hover:text-gray-700 transition"
          title={isUnmasked ? 'Hide' : 'Show'}
        >
          {isUnmasked ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      )}
      
      {tooltip && !canUnmask && (
        <div className="group relative">
          <Info className="w-4 h-4 text-gray-400 cursor-help" />
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">
            {tooltip}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
          </div>
        </div>
      )}
    </div>
  );
}

// Example usage:
// <MaskedField
//   value="+919876543210"
//   type="phone"
//   canUnmask={userRole === 'admin'}
//   tooltip="Contact info revealed after order acceptance"
// />