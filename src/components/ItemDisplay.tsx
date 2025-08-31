import React from 'react';
import { Item } from '../types/shopping';
import { getGroupInfo } from '../data/itemGroups';
import { CheckCircle2, Trash2, Package2 } from 'lucide-react';

interface ItemDisplayProps {
  items: Item[];
  onMarkComplete: (id: string) => void;
  onDeleteItem: (title: string) => void;
}

export const ItemDisplay: React.FC<ItemDisplayProps> = ({
  items,
  onMarkComplete,
  onDeleteItem
}) => {
  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.group]) {
      acc[item.group] = [];
    }
    acc[item.group].push(item);
    return acc;
  }, {} as Record<string, Item[]>);

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <Package2 className="w-20 h-20 mx-auto mb-4 text-gray-300" />
        <h3 className="text-xl font-semibold text-gray-600 mb-2">No items yet</h3>
        <p className="text-gray-500">Start by adding items with voice commands</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {Object.entries(groupedItems).map(([group, groupItems]) => {
        const groupInfo = getGroupInfo(group);
        
        return (
          <div key={group} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="flex items-center p-5 bg-gradient-to-r from-gray-50 to-gray-100 border-b">
              <div className={`w-4 h-4 rounded-full ${groupInfo.colorScheme} mr-3 shadow-sm`} />
              <span className="text-xl font-bold text-gray-800">
                {groupInfo.emoji} {group}
              </span>
              <span className="ml-auto text-sm font-medium text-gray-600 bg-white px-3 py-1 rounded-full">
                {groupItems.length} {groupItems.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            
            <div className="p-5 space-y-3">
              {groupItems.map(item => (
                <div
                  key={item.id}
                  className={`
                    flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-300
                    ${item.isDone 
                      ? 'bg-gray-50 border-gray-200 opacity-70' 
                      : 'bg-white border-gray-100 hover:border-blue-200 hover:shadow-md'
                    }
                  `}
                >
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => onMarkComplete(item.id)}
                      className={`
                        w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-300
                        ${item.isDone
                          ? 'bg-green-500 border-green-500 text-white shadow-lg'
                          : 'border-gray-300 hover:border-green-400 hover:bg-green-50'
                        }
                      `}
                    >
                      {item.isDone && <CheckCircle2 className="w-4 h-4" />}
                    </button>
                    
                    <div>
                      <span className={`text-lg font-semibold ${item.isDone ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                        {item.amount > 1 && `${item.amount}× `}{item.title}
                      </span>
                      <div className="text-sm text-gray-500 mt-1">
                        Added {item.timestamp.toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => onDeleteItem(item.title)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                  >
                    <Trash2 className="w-5 h-5" />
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