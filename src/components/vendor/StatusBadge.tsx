
import { CheckCircle, Clock, XCircle, AlertCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: 'pending' | 'pending_onboarding' | 'pending_verification' | 'verified' | 'rejected' | 'suspended';
  size?: 'sm' | 'md' | 'lg';
}

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  const iconSize = size === 'sm' ? 'w-3 h-3' : size === 'md' ? 'w-4 h-4' : 'w-5 h-5';

  const statusConfig = {
    pending: {
      label: 'Pending',
      color: 'bg-gray-100 text-gray-800 border-gray-300',
      icon: <Clock className={iconSize} />
    },
    pending_onboarding: {
      label: 'Pending Onboarding',
      color: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      icon: <AlertCircle className={iconSize} />
    },
    pending_verification: {
      label: 'Pending Verification',
      color: 'bg-orange-100 text-orange-800 border-orange-300',
      icon: <Clock className={iconSize} />
    },
    verified: {
      label: 'Verified',
      color: 'bg-green-100 text-green-800 border-green-300',
      icon: <CheckCircle className={iconSize} />
    },
    rejected: {
      label: 'Rejected',
      color: 'bg-red-100 text-red-800 border-red-300',
      icon: <XCircle className={iconSize} />
    },
    suspended: {
      label: 'Suspended',
      color: 'bg-gray-100 text-gray-800 border-gray-300',
      icon: <XCircle className={iconSize} />
    }
  };

  const config = statusConfig[status];

  return (
    <span className={`inline-flex items-center gap-1 font-semibold border rounded-full ${sizeClasses[size]} ${config.color}`}>
      {config.icon}
      {config.label}
    </span>
  );
}
