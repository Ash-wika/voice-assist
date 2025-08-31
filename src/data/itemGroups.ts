import { ItemGroup } from '../types/shopping';

export const itemGroups: ItemGroup[] = [
  { title: 'Fresh', colorScheme: 'bg-emerald-500', emoji: '🥬' },
  { title: 'Dairy', colorScheme: 'bg-sky-500', emoji: '🥛' },
  { title: 'Protein', colorScheme: 'bg-rose-500', emoji: '🥩' },
  { title: 'Grains', colorScheme: 'bg-orange-500', emoji: '🌾' },
  { title: 'Drinks', colorScheme: 'bg-teal-500', emoji: '🥤' },
  { title: 'Cleaning', colorScheme: 'bg-indigo-500', emoji: '🧽' },
  { title: 'Miscellaneous', colorScheme: 'bg-neutral-500', emoji: '📦' }
];

export const getGroupInfo = (groupTitle: string): ItemGroup => {
  return itemGroups.find(group => group.title === groupTitle) || itemGroups[itemGroups.length - 1];
};