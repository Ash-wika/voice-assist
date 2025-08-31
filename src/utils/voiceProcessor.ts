import { VoiceCommand } from '../types';

export class VoiceProcessor {
  private static parseQuantity(text: string): { quantity: number; cleanText: string } {
    const quantityPatterns = [
      /(\d+)\s+(bottles?|cans?|boxes?|packs?)\s+of\s+(.+)/i,
      /(\d+)\s+(.+)/i,
      /(a|an|one)\s+(.+)/i,
    ];

    for (const pattern of quantityPatterns) {
      const match = text.match(pattern);
      if (match) {
        if (pattern.source.includes('bottles?|cans?')) {
          return { quantity: parseInt(match[1]), cleanText: match[3] };
        } else if (pattern.source.includes('\\d+')) {
          return { quantity: parseInt(match[1]), cleanText: match[2] };
        } else {
          return { quantity: 1, cleanText: match[2] };
        }
      }
    }

    return { quantity: 1, cleanText: text };
  }

  private static categorizeItem(itemName: string): string {
    const categories = {
      'Produce': ['apple', 'banana', 'orange', 'tomato', 'lettuce', 'carrot', 'onion', 'potato', 'spinach', 'broccoli'],
      'Dairy': ['milk', 'cheese', 'butter', 'yogurt', 'cream', 'eggs'],
      'Meat': ['chicken', 'beef', 'pork', 'fish', 'turkey', 'salmon', 'bacon'],
      'Pantry': ['bread', 'rice', 'pasta', 'oil', 'flour', 'sugar', 'salt', 'pepper'],
      'Beverages': ['water', 'juice', 'soda', 'coffee', 'tea', 'beer', 'wine'],
      'Snacks': ['chips', 'cookies', 'crackers', 'nuts', 'candy', 'chocolate'],
      'Household': ['soap', 'detergent', 'toothpaste', 'shampoo', 'toilet paper', 'cleaning supplies']
    };

    const lowerItem = itemName.toLowerCase();
    for (const [category, items] of Object.entries(categories)) {
      if (items.some(item => lowerItem.includes(item) || item.includes(lowerItem))) {
        return category;
      }
    }
    return 'Other';
  }

  static processVoiceCommand(transcript: string): VoiceCommand {
    const lowerTranscript = transcript.toLowerCase().trim();

    // Remove commands
    if (lowerTranscript.includes('remove') || lowerTranscript.includes('delete')) {
      const itemMatch = lowerTranscript.match(/(?:remove|delete)\s+(.+?)(?:\s+from.*)?$/i);
      if (itemMatch) {
        return {
          action: 'remove',
          item: itemMatch[1].trim()
        };
      }
    }

    // Clear commands
    if (lowerTranscript.includes('clear') || lowerTranscript.includes('empty')) {
      return { action: 'clear' };
    }

    // Search commands
    if (lowerTranscript.includes('find') || lowerTranscript.includes('search')) {
      const itemMatch = lowerTranscript.match(/(?:find|search)\s+(?:me\s+)?(.+)/i);
      if (itemMatch) {
        return {
          action: 'search',
          item: itemMatch[1].trim()
        };
      }
    }

    // Add commands (default action)
    let cleanText = lowerTranscript
      .replace(/^(?:add|buy|get|purchase|i need|i want|put)/i, '')
      .replace(/(?:to my list|to the list|on my list|on the list)$/i, '')
      .trim();

    if (cleanText) {
      const { quantity, cleanText: itemName } = this.parseQuantity(cleanText);
      return {
        action: 'add',
        item: itemName,
        quantity,
        category: this.categorizeItem(itemName)
      };
    }

    return { action: 'add', item: transcript };
  }
}