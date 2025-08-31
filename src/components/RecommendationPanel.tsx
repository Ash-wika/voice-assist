import React from 'react';
import { Recommendation } from '../types/shopping';
import { Brain, Plus } from 'lucide-react';

interface RecommendationPanelProps {
  recommendations: Recommendation[];
  onAddRecommendation: (title: string, group: string) => void;
}

export const RecommendationPanel: React.FC<RecommendationPanelProps> = ({
  recommendations,
  onAddRecommendation
}) => {
  if (recommendations.length === 0) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-2xl p-6 border border-violet-100 shadow-lg">
      <div className="flex items-center mb-5">
        <Brain className="w-6 h-6 text-violet-600 mr-3" />
        <h3 className="text-xl font-bold text-gray-800">Smart Recommendations</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations.map(recommendation => (
          <div
            key={recommendation.id}
            className="bg-white rounded-xl p-5 border border-gray-100 hover:shadow-md transition-all duration-300 hover:scale-105"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-bold text-gray-800 text-lg">{recommendation.title}</h4>
                <p className="text-gray-600 mt-2 text-sm leading-relaxed">{recommendation.rationale}</p>
                <div className="flex items-center mt-3">
                  <span className="inline-block px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
                    {recommendation.group}
                  </span>
                  <div className="ml-2 flex">
                    {Array.from({ length: Math.floor(recommendation.confidence / 2) }).map((_, i) => (
                      <div key={i} className="w-1.5 h-1.5 bg-violet-400 rounded-full mr-1" />
                    ))}
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => onAddRecommendation(recommendation.title, recommendation.group)}
                className="ml-4 p-3 text-violet-600 hover:bg-violet-100 rounded-xl transition-all duration-200 hover:scale-110"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};