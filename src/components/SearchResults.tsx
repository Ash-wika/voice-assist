import React from 'react';
import { ShoppingItem } from '../types';
import { Search, Package } from 'lucide-react';

interface SearchResultsProps {
  query: string;
  results: ShoppingItem[];
  onClose: () => void;
}

export const SearchResults: React.FC<SearchResultsProps> = ({ query, results, onClose }) => {
  if (!query) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <Search className="w-5 h-5 text-blue-500 mr-2" />
          <h3 className="text-lg font-semibold text-gray-800">
            Search Results for "{query}"
          </h3>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 text-sm"
        >
          Close
        </button>
      </div>

      {results.length === 0 ? (
        <div className="text-center py-8">
          <Package className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p className="text-gray-500">No items found matching "{query}"</p>
        </div>
      ) : (
        <div className="space-y-2">
          {results.map(item => (
            <div key={item.id} className="flex items-center p-3 bg-gray-50 rounded-lg">
              <span className="font-medium text-gray-800">
                {item.quantity > 1 && `${item.quantity}x `}{item.name}
              </span>
              <span className="ml-auto text-sm text-gray-600 bg-white px-2 py-1 rounded">
                {item.category}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};