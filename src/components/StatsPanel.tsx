import React from 'react';
import { ShoppingItem } from '../types';
import { ShoppingCart, CheckCircle, Clock } from 'lucide-react';

interface StatsPanelProps {
  items: ShoppingItem[];
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ items }) => {
  const totalItems = items.length;
  const completedItems = items.filter(item => item.completed).length;
  const recentItems = items.filter(item => {
    const hoursSinceAdded = (Date.now() - item.addedAt.getTime()) / (1000 * 60 * 60);
    return hoursSinceAdded < 24;
  }).length;

  const stats = [
    {
      icon: <ShoppingCart className="w-5 h-5" />,
      label: 'Total Items',
      value: totalItems,
      color: 'text-blue-600'
    },
    {
      icon: <CheckCircle className="w-5 h-5" />,
      label: 'Completed',
      value: completedItems,
      color: 'text-green-600'
    },
    {
      icon: <Clock className="w-5 h-5" />,
      label: 'Added Today',
      value: recentItems,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className={`${stat.color} mb-2 flex justify-center`}>
              {stat.icon}
            </div>
            <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};