export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  category: string;
  addedAt: Date;
  completed: boolean;
}

export interface Category {
  name: string;
  color: string;
  icon: string;
}

export interface Suggestion {
  id: string;
  name: string;
  category: string;
  reason: string;
  priority: number;
}

export interface VoiceCommand {
  action: 'add' | 'remove' | 'search' | 'clear' | 'complete';
  item?: string;
  quantity?: number;
  category?: string;
}