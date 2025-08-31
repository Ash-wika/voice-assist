import React from 'react';
import { ShoppingItem } from '../types';
import { getCategoryInfo } from '../data/categories';
import { Check, X, Package } from 'lucide-react';

interface ShoppingListProps {
  items: ShoppingItem[];
  onToggleComplete: (id: string) => void;
  onRemoveItem: (itemName: string) => void;
}

export const ShoppingList: React.FC<ShoppingListProps> = ({
  items,
  onToggleComplete,
  onRemoveItem
}) => {
  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ShoppingItem[]>);

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <p className="text-gray-500 text-lg">Your shopping list is empty</p>
        <p className="text-gray-400 text-sm mt-1">Use voice commands to add items</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {Object.entries(groupedItems).map(([category, categoryItems]) => {
        const categoryInfo = getCategoryInfo(category);
        
        return (
          <div key={category} className="bg-white rounded-xl shadow-sm border">
            <div className="flex items-center p-4 border-b">
              <div className={`w-3 h-3 rounded-full ${categoryInfo.color} mr-3`} />
              <span className="text-lg font-semibold text-gray-800">{categoryInfo.icon} {category}</span>
              <span className="ml-auto text-sm text-gray-500">{categoryItems.length} items</span>
            </div>
            
            <div className="p-4 space-y-2">
              {categoryItems.map(item => (
                <div
                  key={item.id}
                  className={`
                    flex items-center justify-between p-3 rounded-lg border transition-all duration-200
                    ${item.completed 
                      ? 'bg-gray-50 border-gray-200 opacity-60' 
                      : 'bg-white border-gray-100 hover:shadow-sm'
                    }
                  `}
                >
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => onToggleComplete(item.id)}
                      className={`
                        w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200
                        ${item.completed
                          ? 'bg-green-500 border-green-500 text-white'
                          : 'border-gray-300 hover:border-green-400'
                        }
                      `}
                    >
                      {item.completed && <Check className="w-4 h-4" />}
                    </button>
                    
                    <div>
                      <span className={`font-medium ${item.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                        {item.quantity > 1 && `${item.quantity}x `}{item.name}
                      </span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => onRemoveItem(item.name)}
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors duration-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};