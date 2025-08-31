import { useState, useEffect } from 'react';
import { ShoppingItem, VoiceCommand } from '../types';
import { VoiceProcessor } from '../utils/voiceProcessor';

const STORAGE_KEY = 'voice-shopping-list';

export const useShoppingList = () => {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedItems = localStorage.getItem(STORAGE_KEY);
    if (savedItems) {
      try {
        const parsed = JSON.parse(savedItems);
        setItems(parsed.map((item: any) => ({
          ...item,
          addedAt: new Date(item.addedAt)
        })));
      } catch (error) {
        console.error('Error loading saved items:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (name: string, quantity = 1, category = 'Other') => {
    const newItem: ShoppingItem = {
      id: Date.now().toString(),
      name: name.charAt(0).toUpperCase() + name.slice(1),
      quantity,
      category,
      addedAt: new Date(),
      completed: false
    };

    setItems(prev => [...prev, newItem]);
    return newItem;
  };

  const removeItem = (itemName: string) => {
    setItems(prev => prev.filter(item => 
      !item.name.toLowerCase().includes(itemName.toLowerCase())
    ));
  };

  const toggleComplete = (id: string) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const clearList = () => {
    setItems([]);
  };

  const processVoiceCommand = async (transcript: string): Promise<string> => {
    setLoading(true);
    
    try {
      const command = VoiceProcessor.processVoiceCommand(transcript);
      
      switch (command.action) {
        case 'add':
          if (command.item) {
            const item = addItem(command.item, command.quantity, command.category);
            return `Added ${item.quantity} ${item.name} to your list`;
          }
          break;
          
        case 'remove':
          if (command.item) {
            removeItem(command.item);
            return `Removed ${command.item} from your list`;
          }
          break;
          
        case 'clear':
          clearList();
          return 'Cleared your shopping list';
          
        case 'search':
          return `Searching for ${command.item}...`;
          
        default:
          return 'Command not understood. Try "Add milk" or "Remove bread"';
      }
    } catch (error) {
      return 'Sorry, I had trouble processing that command';
    } finally {
      setLoading(false);
    }
    
    return 'Command processed';
  };

  const searchItems = (query: string) => {
    return items.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );
  };

  return {
    items,
    loading,
    addItem,
    removeItem,
    toggleComplete,
    clearList,
    processVoiceCommand,
    searchItems
  };
};