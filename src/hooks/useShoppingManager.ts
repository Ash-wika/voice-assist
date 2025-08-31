import { useState, useEffect } from 'react';
import { Item, SpeechCommand } from '../types/shopping';
import { SpeechAnalyzer } from '../core/speechAnalyzer';

const STORAGE_KEY = 'shopping-assistant-data';

export const useShoppingManager = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setItems(parsed.map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        })));
      } catch (error) {
        console.error('Failed to load saved data:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const createItem = (title: string, amount = 1, group = 'Miscellaneous') => {
    const newItem: Item = {
      id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title: title.charAt(0).toUpperCase() + title.slice(1),
      amount,
      group,
      timestamp: new Date(),
      isDone: false,
      priority: 'medium'
    };

    setItems(prev => [...prev, newItem]);
    return newItem;
  };

  const deleteItem = (itemTitle: string) => {
    setItems(prev => prev.filter(item => 
      !item.title.toLowerCase().includes(itemTitle.toLowerCase())
    ));
  };

  const markComplete = (id: string) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, isDone: !item.isDone } : item
    ));
  };

  const resetList = () => {
    setItems([]);
  };

  const executeSpeechCommand = async (transcript: string): Promise<string> => {
    setIsProcessing(true);
    
    try {
      const command = SpeechAnalyzer.analyzeSpeech(transcript);
      
      switch (command.type) {
        case 'create':
          if (command.target) {
            const item = createItem(command.target, command.amount, command.group);
            return `Added ${item.amount} ${item.title} to your shopping list`;
          }
          break;
          
        case 'delete':
          if (command.target) {
            deleteItem(command.target);
            return `Removed ${command.target} from your list`;
          }
          break;
          
        case 'reset':
          resetList();
          return 'Shopping list has been cleared';
          
        case 'find':
          return `Looking for ${command.target} in your list`;
          
        case 'mark':
          return `Marked items as complete`;
          
        default:
          return 'Command not recognized. Try "Add bananas" or "Remove milk"';
      }
    } catch (error) {
      return 'Unable to process that command';
    } finally {
      setIsProcessing(false);
    }
    
    return 'Command executed';
  };

  const findItems = (searchTerm: string) => {
    return items.filter(item =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  return {
    items,
    isProcessing,
    createItem,
    deleteItem,
    markComplete,
    resetList,
    executeSpeechCommand,
    findItems
  };
};