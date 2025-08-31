import { ShoppingItem, Suggestion } from '../types';

export class SuggestionEngine {
  private static commonItems = [
    { name: 'Milk', category: 'Dairy', reason: 'Frequently purchased item' },
    { name: 'Bread', category: 'Pantry', reason: 'Daily essential' },
    { name: 'Eggs', category: 'Dairy', reason: 'Versatile ingredient' },
    { name: 'Bananas', category: 'Produce', reason: 'Healthy snack option' },
    { name: 'Chicken breast', category: 'Meat', reason: 'Lean protein source' },
    { name: 'Rice', category: 'Pantry', reason: 'Staple food item' },
    { name: 'Apples', category: 'Produce', reason: 'Rich in fiber and vitamins' },
    { name: 'Yogurt', category: 'Dairy', reason: 'Probiotic benefits' }
  ];

  private static seasonalItems = {
    winter: [
      { name: 'Hot chocolate', category: 'Beverages', reason: 'Perfect for cold weather' },
      { name: 'Soup ingredients', category: 'Pantry', reason: 'Warming comfort food' }
    ],
    spring: [
      { name: 'Fresh herbs', category: 'Produce', reason: 'Spring cooking essentials' },
      { name: 'Asparagus', category: 'Produce', reason: 'In season now' }
    ],
    summer: [
      { name: 'Watermelon', category: 'Produce', reason: 'Refreshing summer fruit' },
      { name: 'Ice cream', category: 'Dairy', reason: 'Beat the heat' }
    ],
    fall: [
      { name: 'Pumpkin', category: 'Produce', reason: 'Autumn seasonal favorite' },
      { name: 'Cinnamon', category: 'Pantry', reason: 'Perfect for fall baking' }
    ]
  };

  static generateSuggestions(currentList: ShoppingItem[]): Suggestion[] {
    const suggestions: Suggestion[] = [];
    const currentItems = new Set(currentList.map(item => item.name.toLowerCase()));
    
    // Add common items not in list
    this.commonItems.forEach((item, index) => {
      if (!currentItems.has(item.name.toLowerCase())) {
        suggestions.push({
          id: `common-${index}`,
          name: item.name,
          category: item.category,
          reason: item.reason,
          priority: 5
        });
      }
    });

    // Add seasonal suggestions
    const currentSeason = this.getCurrentSeason();
    this.seasonalItems[currentSeason].forEach((item, index) => {
      if (!currentItems.has(item.name.toLowerCase())) {
        suggestions.push({
          id: `seasonal-${index}`,
          name: item.name,
          category: item.category,
          reason: item.reason,
          priority: 7
        });
      }
    });

    // Sort by priority and return top 6
    return suggestions
      .sort((a, b) => b.priority - a.priority)
      .slice(0, 6);
  }

  private static getCurrentSeason(): keyof typeof SuggestionEngine.seasonalItems {
    const month = new Date().getMonth();
    if (month >= 2 && month <= 4) return 'spring';
    if (month >= 5 && month <= 7) return 'summer';
    if (month >= 8 && month <= 10) return 'fall';
    return 'winter';
  }

  static getSubstitutes(itemName: string): string[] {
    const substitutes: Record<string, string[]> = {
      'milk': ['almond milk', 'oat milk', 'soy milk', 'coconut milk'],
      'butter': ['olive oil', 'coconut oil', 'margarine'],
      'sugar': ['honey', 'maple syrup', 'stevia'],
      'bread': ['tortillas', 'pita bread', 'crackers'],
      'chicken': ['turkey', 'tofu', 'fish'],
      'beef': ['turkey', 'chicken', 'plant-based meat']
    };

    return substitutes[itemName.toLowerCase()] || [];
  }
}