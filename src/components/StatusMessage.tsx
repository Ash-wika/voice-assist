import React from 'react';
import { CheckCircle2, AlertTriangle, Info } from 'lucide-react';

interface StatusMessageProps {
  message: string;
  variant: 'success' | 'error' | 'info';
  visible: boolean;
}

export const StatusMessage: React.FC<StatusMessageProps> = ({ message, variant, visible }) => {
  if (!visible) return null;

  const iconMap = {
    success: <CheckCircle2 className="w-6 h-6 text-green-600" />,
    error: <AlertTriangle className="w-6 h-6 text-red-600" />,
    info: <Info className="w-6 h-6 text-blue-600" />
  };

  const styleMap = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800'
  };

  return (
    <div className={`
      ${styleMap[variant]} border-2 rounded-xl p-4 mb-6 flex items-center space-x-3
      animate-in slide-in-from-top-4 duration-500 shadow-sm
    `}>
      {iconMap[variant]}
      <p className="font-semibold text-lg">{message}</p>
    </div>
  );
};