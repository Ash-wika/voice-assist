import { SpeechCommand } from '../types/shopping';

export class SpeechAnalyzer {
  private static extractAmount(input: string): { amount: number; cleanInput: string } {
    const amountRegex = [
      /(\d+)\s+(bottles?|jars?|cans?|packages?)\s+of\s+(.+)/i,
      /(\d+)\s+(.+)/i,
      /(one|two|three|four|five|six|seven|eight|nine|ten)\s+(.+)/i,
    ];

    const numberWords: Record<string, number> = {
      'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5,
      'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10
    };

    for (const regex of amountRegex) {
      const match = input.match(regex);
      if (match) {
        if (regex.source.includes('bottles?|jars?')) {
          return { amount: parseInt(match[1]), cleanInput: match[3] };
        } else if (regex.source.includes('\\d+')) {
          return { amount: parseInt(match[1]), cleanInput: match[2] };
        } else {
          const wordNumber = numberWords[match[1].toLowerCase()] || 1;
          return { amount: wordNumber, cleanInput: match[2] };
        }
      }
    }

    return { amount: 1, cleanInput: input };
  }

  private static determineGroup(itemTitle: string): string {
    const groupMappings = {
      'Fresh': ['apple', 'banana', 'orange', 'lettuce', 'tomato', 'cucumber', 'spinach', 'carrot'],
      'Dairy': ['milk', 'cheese', 'butter', 'yogurt', 'cream', 'eggs'],
      'Protein': ['chicken', 'beef', 'fish', 'turkey', 'tofu', 'beans'],
      'Grains': ['bread', 'rice', 'pasta', 'cereal', 'oats', 'quinoa'],
      'Drinks': ['water', 'juice', 'coffee', 'tea', 'soda'],
      'Cleaning': ['soap', 'detergent', 'shampoo', 'toothpaste', 'tissues']
    };

    const lowerTitle = itemTitle.toLowerCase();
    for (const [group, keywords] of Object.entries(groupMappings)) {
      if (keywords.some(keyword => lowerTitle.includes(keyword))) {
        return group;
      }
    }
    return 'Miscellaneous';
  }

  static analyzeSpeech(transcript: string): SpeechCommand {
    const normalizedText = transcript.toLowerCase().trim();

    // Delete operations
    if (normalizedText.includes('remove') || normalizedText.includes('delete')) {
      const itemMatch = normalizedText.match(/(?:remove|delete)\s+(.+?)(?:\s+from.*)?$/i);
      if (itemMatch) {
        return {
          type: 'delete',
          target: itemMatch[1].trim()
        };
      }
    }

    // Reset operations
    if (normalizedText.includes('clear') || normalizedText.includes('reset')) {
      return { type: 'reset' };
    }

    // Search operations
    if (normalizedText.includes('find') || normalizedText.includes('search') || normalizedText.includes('look for')) {
      const itemMatch = normalizedText.match(/(?:find|search|look for)\s+(.+)/i);
      if (itemMatch) {
        return {
          type: 'find',
          target: itemMatch[1].trim()
        };
      }
    }

    // Mark complete operations
    if (normalizedText.includes('done') || normalizedText.includes('complete') || normalizedText.includes('got')) {
      const itemMatch = normalizedText.match(/(?:done|complete|got)\s+(.+)/i);
      if (itemMatch) {
        return {
          type: 'mark',
          target: itemMatch[1].trim()
        };
      }
    }

    // Create operations (default)
    let processedText = normalizedText
      .replace(/^(?:add|buy|get|purchase|need|want)/i, '')
      .replace(/(?:to my list|to the list|please)$/i, '')
      .trim();

    if (processedText) {
      const { amount, cleanInput } = this.extractAmount(processedText);
      return {
        type: 'create',
        target: cleanInput,
        amount,
        group: this.determineGroup(cleanInput)
      };
    }

    return { type: 'create', target: transcript };
  }
}