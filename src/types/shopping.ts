export interface Item {
  id: string;
  title: string;
  amount: number;
  group: string;
  timestamp: Date;
  isDone: boolean;
  priority: 'low' | 'medium' | 'high';
}

export interface ItemGroup {
  title: string;
  colorScheme: string;
  emoji: string;
}

export interface Recommendation {
  id: string;
  title: string;
  group: string;
  confidence: number;
  rationale: string;
}

export interface SpeechCommand {
  type: 'create' | 'delete' | 'find' | 'reset' | 'mark';
  target?: string;
  amount?: number;
  group?: string;
}