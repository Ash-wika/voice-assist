import React from 'react';
import { Mic, MicOff, Loader } from 'lucide-react';

interface SpeechInterfaceProps {
  isActive: boolean;
  isAvailable: boolean;
  isProcessing: boolean;
  onActivate: () => void;
}

export const SpeechInterface: React.FC<SpeechInterfaceProps> = ({
  isActive,
  isAvailable,
  isProcessing,
  onActivate
}) => {
  if (!isAvailable) {
    return (
      <div className="text-center p-6">
        <MicOff className="w-12 h-12 mx-auto mb-3 text-gray-400" />
        <p className="text-gray-500">Speech recognition unavailable</p>
        <p className="text-sm text-gray-400 mt-1">Please use a supported browser</p>
      </div>
    );
  }

  return (
    <div className="text-center">
      <button
        onClick={onActivate}
        disabled={isProcessing}
        className={`
          relative w-24 h-24 rounded-full transition-all duration-500 shadow-xl
          ${isActive 
            ? 'bg-gradient-to-r from-red-500 to-pink-500 scale-110' 
            : 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-105'
          }
          ${isProcessing ? 'opacity-60 cursor-not-allowed' : 'hover:shadow-2xl'}
          focus:outline-none focus:ring-4 focus:ring-blue-300
        `}
      >
        {isProcessing ? (
          <Loader className="w-10 h-10 text-white mx-auto animate-spin" />
        ) : (
          <Mic className="w-10 h-10 text-white mx-auto" />
        )}
        
        {isActive && (
          <>
            <div className="absolute inset-0 rounded-full border-4 border-red-300 animate-ping opacity-75" />
            <div className="absolute inset-0 rounded-full border-2 border-red-400 animate-pulse" />
          </>
        )}
      </button>
      
      <div className="mt-4">
        <p className="text-lg font-medium text-gray-700">
          {isActive ? 'Listening to your command...' : isProcessing ? 'Processing...' : 'Press to speak'}
        </p>
        
        <div className="mt-2 text-sm text-gray-500 space-y-1">
          <p>💬 "Add 3 apples"</p>
          <p>🗑️ "Remove bread"</p>
          <p>🔍 "Find milk"</p>
        </div>
      </div>
    </div>
  );
};