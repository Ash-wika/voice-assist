import React from 'react';
import { Suggestion } from '../types';
import { Lightbulb, Plus } from 'lucide-react';

interface SmartSuggestionsProps {
  suggestions: Suggestion[];
  onAddSuggestion: (name: string, category: string) => void;
}

export const SmartSuggestions: React.FC<SmartSuggestionsProps> = ({
  suggestions,
  onAddSuggestion
}) => {
  if (suggestions.length === 0) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-100">
      <div className="flex items-center mb-4">
        <Lightbulb className="w-5 h-5 text-purple-600 mr-2" />
        <h3 className="text-lg font-semibold text-gray-800">Smart Suggestions</h3>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {suggestions.map(suggestion => (
          <div
            key={suggestion.id}
            className="bg-white rounded-lg p-4 border border-gray-100 hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">{suggestion.name}</h4>
                <p className="text-sm text-gray-600 mt-1">{suggestion.reason}</p>
                <span className="inline-block px-2 py-1 mt-2 text-xs bg-gray-100 text-gray-600 rounded-full">
                  {suggestion.category}
                </span>
              </div>
              
              <button
                onClick={() => onAddSuggestion(suggestion.name, suggestion.category)}
                className="ml-3 p-2 text-blue-500 hover:bg-blue-50 rounded-full transition-colors duration-200"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};