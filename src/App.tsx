import React, { useState, useCallback } from 'react';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { useShoppingManager } from './hooks/useShoppingManager';
import { RecommendationEngine } from './core/recommendationEngine';
import { SpeechInterface } from './components/SpeechInterface';
import { ItemDisplay } from './components/ItemDisplay';
import { RecommendationPanel } from './components/RecommendationPanel';
import { StatusMessage } from './components/StatusMessage';
import { SearchDisplay } from './components/SearchDisplay';
import { AnalyticsPanel } from './components/AnalyticsPanel';
import { ShoppingBag} from 'lucide-react';
import { Item } from './types/shopping';

function App() {
  const [statusMessage, setStatusMessage] = useState<{
    text: string;
    variant: 'success' | 'error' | 'info';
    visible: boolean;
  }>({ text: '', variant: 'info', visible: false });
  
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<Item[]>([]);

  const {
    items,
    isProcessing,
    createItem,
    deleteItem,
    markComplete,
    // resetList,
    executeSpeechCommand,
    findItems
  } = useShoppingManager();

  const displayStatus = useCallback((text: string, variant: 'success' | 'error' | 'info') => {
    setStatusMessage({ text, variant, visible: true });
    setTimeout(() => setStatusMessage(prev => ({ ...prev, visible: false })), 4000);
  }, []);

  const handleSpeechResult = useCallback(async (transcript: string) => {
    try {
      if (transcript.toLowerCase().includes('search') || transcript.toLowerCase().includes('find')) {
        const query = transcript.replace(/(?:search|find)\s+(?:for\s+)?/i, '').trim();
        setSearchTerm(query);
        setSearchResults(findItems(query));
        displayStatus(`Searching for "${query}"`, 'info');
      } else {
        const response = await executeSpeechCommand(transcript);
        displayStatus(response, 'success');
      }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      displayStatus('Could not process that command', 'error');
    }
  }, [executeSpeechCommand, findItems, displayStatus]);

  const handleSpeechError = useCallback((error: string) => {
    displayStatus(`Speech error: ${error}`, 'error');
  }, [displayStatus]);

  const { isActive, isAvailable, activate } = useSpeechRecognition({
    onTranscript: handleSpeechResult,
    onError: handleSpeechError
  });

  const recommendations = RecommendationEngine.generateRecommendations(items);

  const handleAddRecommendation = (title: string, group: string) => {
    createItem(title, 1, group);
    displayStatus(`Added ${title} to your shopping list`, 'success');
  };

  const clearSearch = () => {
    setSearchTerm('');
    setSearchResults([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-6 py-10 max-w-5xl">
        {/* Application Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-4 rounded-3xl shadow-xl">
              <ShoppingBag className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-700 to-indigo-800 bg-clip-text text-transparent mb-3">
            Voice Shopping Assistant
          </h1>
          <p className="text-gray-700 text-xl font-medium">
            Intelligent voice-powered shopping list management
          </p>
        </div>

        {/* Speech Interface */}
        <div className="mb-12">
          <SpeechInterface
            isActive={isActive}
            isAvailable={isAvailable}
            isProcessing={isProcessing}
            onActivate={activate}
          />
        </div>

        {/* Status Messages */}
        <StatusMessage
          message={statusMessage.text}
          variant={statusMessage.variant}
          visible={statusMessage.visible}
        />

        {/* Search Results */}
        <SearchDisplay
          searchTerm={searchTerm}
          results={searchResults}
          onClearSearch={clearSearch}
        />

        {/* Analytics Dashboard */}
        {items.length > 0 && (
          <AnalyticsPanel items={items} />
        )}

        {/* Smart Recommendations */}
        <RecommendationPanel
          recommendations={recommendations}
          onAddRecommendation={handleAddRecommendation}
        />

        {/* Shopping List Display */}
        <div className="mb-12">
          <ItemDisplay
            items={items}
            onMarkComplete={markComplete}
            onDeleteItem={deleteItem}
          />
        </div>

        {/* Usage Guide */}
        <div className="bg-white rounded-2xl shadow-lg border p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Voice Command Examples</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
            <div className="p-4 bg-blue-50 rounded-xl">
              <span className="font-semibold">"Add 3 bottles of water"</span>
            </div>
            <div className="p-4 bg-green-50 rounded-xl">
              <span className="font-semibold">"Remove cheese from list"</span>
            </div>
            <div className="p-4 bg-purple-50 rounded-xl">
              <span className="font-semibold">"Find organic vegetables"</span>
            </div>
            <div className="p-4 bg-orange-50 rounded-xl">
              <span className="font-semibold">"Clear my shopping list"</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;