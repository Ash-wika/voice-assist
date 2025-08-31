import React from 'react';
import { Item } from '../types/shopping';
import { Search, Package2 } from 'lucide-react';

interface SearchDisplayProps {
  searchTerm: string;
  results: Item[];
  onClearSearch: () => void;
}

export const SearchDisplay: React.FC<SearchDisplayProps> = ({ searchTerm, results, onClearSearch }) => {
  if (!searchTerm) return null;

  return (
    <div className="bg-white rounded-2xl shadow-lg border p-6 mb-8">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center">
          <Search className="w-6 h-6 text-blue-600 mr-3" />
          <h3 className="text-xl font-bold text-gray-800">
            Search: "{searchTerm}"
          </h3>
        </div>
        <button
          onClick={onClearSearch}
          className="text-gray-500 hover:text-gray-700 font-medium"
        >
          Clear
        </button>
      </div>

      {results.length === 0 ? (
        <div className="text-center py-12">
          <Package2 className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-gray-600 text-lg">No matches found for "{searchTerm}"</p>
        </div>
      ) : (
        <div className="space-y-3">
          {results.map(item => (
            <div key={item.id} className="flex items-center p-4 bg-blue-50 rounded-xl border border-blue-100">
              <span className="font-semibold text-gray-800 text-lg">
                {item.amount > 1 && `${item.amount}× `}{item.title}
              </span>
              <span className="ml-auto text-sm font-medium text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
                {item.group}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};