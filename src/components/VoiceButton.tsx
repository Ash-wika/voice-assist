import React from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';

interface VoiceButtonProps {
  isListening: boolean;
  isSupported: boolean;
  loading: boolean;
  onClick: () => void;
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({
  isListening,
  isSupported,
  loading,
  onClick
}) => {
  if (!isSupported) {
    return (
      <div className="text-center p-4">
        <MicOff className="w-8 h-8 mx-auto mb-2 text-gray-400" />
        <p className="text-sm text-gray-500">Voice recognition not supported in this browser</p>
      </div>
    );
  }

  return (
    <div className="text-center">
      <button
        onClick={onClick}
        disabled={loading}
        className={`
          relative w-20 h-20 rounded-full transition-all duration-300 shadow-lg
          ${isListening 
            ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
            : 'bg-blue-500 hover:bg-blue-600'
          }
          ${loading ? 'opacity-50 cursor-not-allowed' : ''}
          focus:outline-none focus:ring-4 focus:ring-blue-300
        `}
      >
        {loading ? (
          <Loader2 className="w-8 h-8 text-white mx-auto animate-spin" />
        ) : isListening ? (
          <Mic className="w-8 h-8 text-white mx-auto" />
        ) : (
          <Mic className="w-8 h-8 text-white mx-auto" />
        )}
        
        {isListening && (
          <div className="absolute inset-0 rounded-full border-4 border-red-300 animate-ping" />
        )}
      </button>
      
      <p className="mt-3 text-sm text-gray-600">
        {isListening ? 'Listening...' : loading ? 'Processing...' : 'Tap to speak'}
      </p>
      
      <p className="mt-1 text-xs text-gray-400">
        Try: "Add milk", "Remove bread", "Clear list"
      </p>
    </div>
  );
};