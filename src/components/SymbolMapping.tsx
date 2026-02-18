import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Layers, Sparkles } from 'lucide-react';

interface SymbolData {
  symbol: string;
  category: string;
  count: number;
  avgSignificance: number;
}

interface SymbolMappingProps {
  refresh: number;
}

export default function SymbolMapping({ refresh }: SymbolMappingProps) {
  const { user } = useAuth();
  const [symbols, setSymbols] = useState<SymbolData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    loadSymbols();
  }, [user, refresh]);

  const loadSymbols = async () => {
    if (!user) return;

    setLoading(true);

    try {
      const { data: dreamsData } = await supabase
        .from('dreams')
        .select('id')
        .eq('user_id', user.id);

      if (dreamsData && dreamsData.length > 0) {
        const dreamIds = dreamsData.map(d => d.id);

        const { data: symbolsData } = await supabase
          .from('dream_symbols')
          .select('symbol, category, significance')
          .in('dream_id', dreamIds);

        if (symbolsData) {
          const symbolMap = symbolsData.reduce((acc, s) => {
            const key = s.symbol;
            if (!acc[key]) {
              acc[key] = {
                symbol: s.symbol,
                category: s.category,
                count: 0,
                totalSignificance: 0,
              };
            }
            acc[key].count++;
            acc[key].totalSignificance += s.significance;
            return acc;
          }, {} as Record<string, any>);

          const processedSymbols = Object.values(symbolMap).map((s: any) => ({
            symbol: s.symbol,
            category: s.category,
            count: s.count,
            avgSignificance: Math.round((s.totalSignificance / s.count) * 10) / 10,
          }));

          setSymbols(processedSymbols.sort((a, b) => b.avgSignificance - a.avgSignificance));
        }
      }
    } catch (error) {
      console.error('Error loading symbols:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = Array.from(new Set(symbols.map(s => s.category)));

  const filteredSymbols = selectedCategory
    ? symbols.filter(s => s.category === selectedCategory)
    : symbols;

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      nature: 'bg-green-500',
      animal: 'bg-orange-500',
      person: 'bg-blue-500',
      object: 'bg-purple-500',
      action: 'bg-yellow-500',
      transformation: 'bg-pink-500',
      place: 'bg-cyan-500',
      body: 'bg-red-500',
      state: 'bg-indigo-500',
      situation: 'bg-emerald-500',
      concept: 'bg-violet-500',
    };
    return colors[category] || 'bg-gray-500';
  };

  if (loading) {
    return (
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
        <div className="flex items-center justify-center py-8">
          <div className="w-12 h-12 border-4 border-purple-400/30 border-t-purple-400 rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (symbols.length === 0) {
    return (
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl">
            <Layers className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Symbol Mapping</h2>
            <p className="text-purple-200 text-sm">Visual representation of dream symbols</p>
          </div>
        </div>
        <div className="text-center py-8">
          <p className="text-purple-200">
            Record dreams to see a visual map of your symbols.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20 animate-slide-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl">
          <Layers className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Symbol Mapping</h2>
          <p className="text-purple-200 text-sm">{symbols.length} unique symbols discovered</p>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
              selectedCategory === null
                ? 'bg-white text-purple-900 shadow-lg'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            All Categories
          </button>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 capitalize ${
                selectedCategory === category
                  ? 'bg-white text-purple-900 shadow-lg'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredSymbols.map((symbol, idx) => {
          const size = Math.min(120, 60 + symbol.avgSignificance * 6);
          return (
            <div
              key={idx}
              className="relative group"
              style={{
                animation: `float ${3 + (idx % 3)}s ease-in-out infinite`,
                animationDelay: `${idx * 0.1}s`,
              }}
            >
              <div
                className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-white/20 p-4 hover:scale-105 transition-all duration-300 cursor-pointer"
                style={{ minHeight: `${size}px` }}
              >
                <div className={`w-3 h-3 ${getCategoryColor(symbol.category)} rounded-full mb-2 shadow-lg`}></div>
                <span className="text-white font-bold text-center capitalize mb-1">
                  {symbol.symbol}
                </span>
                <span className="text-purple-200 text-xs">{symbol.count}×</span>
                <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full p-2">
                    <Sparkles className="w-3 h-3 text-white" />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                <div className="bg-gray-900 text-white text-xs rounded-lg py-2 px-3 whitespace-nowrap shadow-xl">
                  Significance: {symbol.avgSignificance}/10
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
