import { useState } from 'react';
import { LogOut, Moon, Sparkles, BookOpen, BarChart3, Map } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import DreamInput from './DreamInput';
import DreamTimeline from './DreamTimeline';
import MoodVisualization from './MoodVisualization';
import PatternAnalysis from './PatternAnalysis';
import SymbolMapping from './SymbolMapping';

type Tab = 'input' | 'timeline' | 'analysis' | 'symbols';

export default function Dashboard() {
  const { signOut, user } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('input');
  const [refreshKey, setRefreshKey] = useState(0);

  const handleDreamAdded = () => {
    setRefreshKey(prev => prev + 1);
    setActiveTab('timeline');
  };

  const tabs = [
    { id: 'input' as Tab, label: 'New Dream', icon: Moon },
    { id: 'timeline' as Tab, label: 'Timeline', icon: BookOpen },
    { id: 'analysis' as Tab, label: 'Analysis', icon: BarChart3 },
    { id: 'symbols' as Tab, label: 'Symbols', icon: Map },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="stars"></div>
        <div className="twinkling"></div>
      </div>

      <div className="relative z-10">
        <header className="bg-white/10 backdrop-blur-lg border-b border-white/20 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl">
                  <Moon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white flex items-center gap-2">
                    Dream Interpreter
                    <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
                  </h1>
                  <p className="text-xs text-purple-200 hidden sm:block">
                    {user?.email}
                  </p>
                </div>
              </div>
              <button
                onClick={() => signOut()}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all duration-300"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>
        </header>

        <nav className="bg-white/5 backdrop-blur-lg border-b border-white/10 sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-2 overflow-x-auto py-3">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'bg-white text-purple-900 shadow-lg'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'input' && (
            <div className="max-w-3xl mx-auto">
              <DreamInput onDreamAdded={handleDreamAdded} />
            </div>
          )}

          {activeTab === 'timeline' && (
            <div className="max-w-4xl mx-auto">
              <DreamTimeline refresh={refreshKey} />
            </div>
          )}

          {activeTab === 'analysis' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MoodVisualization refresh={refreshKey} />
              <PatternAnalysis refresh={refreshKey} />
            </div>
          )}

          {activeTab === 'symbols' && (
            <SymbolMapping refresh={refreshKey} />
          )}
        </main>

        <footer className="bg-white/5 backdrop-blur-lg border-t border-white/10 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="text-center space-y-2">
              <p className="text-white font-semibold">
                Created by Achref Rhouma
              </p>
              <p className="text-purple-200 text-sm">
                Dream Interpreter - Unlock the mysteries of your subconscious mind
              </p>
              <p className="text-purple-300 text-xs">
                Licensed under MIT License - Open Source
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
