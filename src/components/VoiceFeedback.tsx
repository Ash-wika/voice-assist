import React from 'react';
import { CheckCircle, AlertCircle, Volume2 } from 'lucide-react';

interface VoiceFeedbackProps {
  message: string;
  type: 'success' | 'error' | 'info';
  show: boolean;
}

export const VoiceFeedback: React.FC<VoiceFeedbackProps> = ({ message, type, show }) => {
  if (!show) return null;

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-500" />,
    error: <AlertCircle className="w-5 h-5 text-red-500" />,
    info: <Volume2 className="w-5 h-5 text-blue-500" />
  };

  const bgColors = {
    success: 'bg-green-50 border-green-200',
    error: 'bg-red-50 border-red-200',
    info: 'bg-blue-50 border-blue-200'
  };

  return (
    <div className={`
      ${bgColors[type]} border rounded-lg p-4 mb-6 flex items-center space-x-3
      animate-in slide-in-from-top-2 duration-300
    `}>
      {icons[type]}
      <p className="text-gray-800 font-medium">{message}</p>
    </div>
  );
};