import { Category } from '../types';

export const categories: Category[] = [
  { name: 'Produce', color: 'bg-green-500', icon: '🥬' },
  { name: 'Dairy', color: 'bg-blue-500', icon: '🥛' },
  { name: 'Meat', color: 'bg-red-500', icon: '🥩' },
  { name: 'Pantry', color: 'bg-amber-500', icon: '🥫' },
  { name: 'Beverages', color: 'bg-cyan-500', icon: '🥤' },
  { name: 'Snacks', color: 'bg-purple-500', icon: '🍿' },
  { name: 'Household', color: 'bg-gray-500', icon: '🧽' },
  { name: 'Other', color: 'bg-slate-500', icon: '📦' }
];

export const getCategoryInfo = (categoryName: string): Category => {
  return categories.find(cat => cat.name === categoryName) || categories[categories.length - 1];
};