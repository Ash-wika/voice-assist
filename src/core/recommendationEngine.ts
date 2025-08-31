import { Item, Recommendation } from '../types/shopping';

export class RecommendationEngine {
  private static essentialItems = [
    { title: 'Milk', group: 'Dairy', rationale: 'Essential daily nutrition' },
    { title: 'Bread', group: 'Grains', rationale: 'Breakfast and meal staple' },
    { title: 'Eggs', group: 'Dairy', rationale: 'Versatile protein source' },
    { title: 'Bananas', group: 'Fresh', rationale: 'Quick energy and potassium' },
    { title: 'Chicken', group: 'Protein', rationale: 'Lean protein option' },
    { title: 'Rice', group: 'Grains', rationale: 'Filling carbohydrate base' },
    { title: 'Apples', group: 'Fresh', rationale: 'Fiber and natural sweetness' },
    { title: 'Yogurt', group: 'Dairy', rationale: 'Probiotics for gut health' }
  ];

  private static seasonalItems = {
    winter: [
      { title: 'Hot cocoa', group: 'Drinks', rationale: 'Warm comfort beverage' },
      { title: 'Soup mix', group: 'Grains', rationale: 'Hearty winter meals' }
    ],
    spring: [
      { title: 'Fresh herbs', group: 'Fresh', rationale: 'Spring cooking enhancement' },
      { title: 'Strawberries', group: 'Fresh', rationale: 'Peak spring flavor' }
    ],
    summer: [
      { title: 'Watermelon', group: 'Fresh', rationale: 'Hydrating summer treat' },
      { title: 'Iced tea', group: 'Drinks', rationale: 'Refreshing summer drink' }
    ],
    autumn: [
      { title: 'Pumpkin', group: 'Fresh', rationale: 'Fall seasonal favorite' },
      { title: 'Cinnamon', group: 'Grains', rationale: 'Autumn baking spice' }
    ]
  };

  static generateRecommendations(currentItems: Item[]): Recommendation[] {
    const recommendations: Recommendation[] = [];
    const existingTitles = new Set(currentItems.map(item => item.title.toLowerCase()));
    
    // Add essential items not in current list
    this.essentialItems.forEach((item, index) => {
      if (!existingTitles.has(item.title.toLowerCase())) {
        recommendations.push({
          id: `essential-${index}`,
          title: item.title,
          group: item.group,
          rationale: item.rationale,
          confidence: 8
        });
      }
    });

    // Add seasonal recommendations
    const currentSeason = this.detectSeason();
    this.seasonalItems[currentSeason].forEach((item, index) => {
      if (!existingTitles.has(item.title.toLowerCase())) {
        recommendations.push({
          id: `seasonal-${index}`,
          title: item.title,
          group: item.group,
          rationale: item.rationale,
          confidence: 9
        });
      }
    });

    // Sort by confidence and return top recommendations
    return recommendations
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 8);
  }

  private static detectSeason(): keyof typeof RecommendationEngine.seasonalItems {
    const month = new Date().getMonth();
    if (month >= 2 && month <= 4) return 'spring';
    if (month >= 5 && month <= 7) return 'summer';
    if (month >= 8 && month <= 10) return 'autumn';
    return 'winter';
  }

  static findAlternatives(itemTitle: string): string[] {
    const alternatives: Record<string, string[]> = {
      'milk': ['almond milk', 'oat milk', 'coconut milk', 'soy milk'],
      'butter': ['olive oil', 'coconut oil', 'avocado oil'],
      'sugar': ['honey', 'maple syrup', 'agave nectar'],
      'bread': ['wraps', 'pita bread', 'bagels'],
      'chicken': ['turkey', 'fish', 'tofu'],
      'beef': ['turkey', 'chicken', 'lentils']
    };

    return alternatives[itemTitle.toLowerCase()] || [];
  }
}