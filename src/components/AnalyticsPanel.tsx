import React from 'react';
import { Item } from '../types/shopping';
import { BarChart3, Target, TrendingUp } from 'lucide-react';

interface AnalyticsPanelProps {
  items: Item[];
}

export const AnalyticsPanel: React.FC<AnalyticsPanelProps> = ({ items }) => {
  const totalCount = items.length;
  const completedCount = items.filter(item => item.isDone).length;
  const todayCount = items.filter(item => {
    const hoursAgo = (Date.now() - item.timestamp.getTime()) / (1000 * 60 * 60);
    return hoursAgo < 24;
  }).length;

  const metrics = [
    {
      icon: <BarChart3 className="w-6 h-6" />,
      label: 'Total Items',
      value: totalCount,
      colorScheme: 'text-blue-600 bg-blue-50'
    },
    {
      icon: <Target className="w-6 h-6" />,
      label: 'Completed',
      value: completedCount,
      colorScheme: 'text-green-600 bg-green-50'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      label: 'Added Today',
      value: todayCount,
      colorScheme: 'text-purple-600 bg-purple-50'
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg border p-6 mb-8">
      <div className="grid grid-cols-3 gap-6">
        {metrics.map((metric, index) => (
          <div key={index} className="text-center">
            <div className={`${metric.colorScheme} w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-sm`}>
              {metric.icon}
            </div>
            <div className="text-3xl font-bold text-gray-800 mb-1">{metric.value}</div>
            <div className="text-sm font-medium text-gray-600">{metric.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};