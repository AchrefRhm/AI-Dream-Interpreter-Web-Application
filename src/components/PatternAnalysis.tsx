import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { TrendingUp, Target, Brain, Zap } from 'lucide-react';

interface Pattern {
  symbol: string;
  count: number;
  category: string;
}

interface PatternAnalysisProps {
  refresh: number;
}

export default function PatternAnalysis({ refresh }: PatternAnalysisProps) {
  const { user } = useAuth();
  const [patterns, setPatterns] = useState<Pattern[]>([]);
  const [totalDreams, setTotalDreams] = useState(0);
  const [avgMood, setAvgMood] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPatterns();
  }, [user, refresh]);

  const loadPatterns = async () => {
    if (!user) return;

    setLoading(true);

    try {
      const { data: dreamsData } = await supabase
        .from('dreams')
        .select('id, mood_score')
        .eq('user_id', user.id);

      if (dreamsData) {
        setTotalDreams(dreamsData.length);
        const avgMoodScore = dreamsData.length > 0
          ? dreamsData.reduce((sum, d) => sum + d.mood_score, 0) / dreamsData.length
          : 0;
        setAvgMood(Math.round(avgMoodScore * 10) / 10);

        const dreamIds = dreamsData.map(d => d.id);

        if (dreamIds.length > 0) {
          const { data: symbolsData } = await supabase
            .from('dream_symbols')
            .select('symbol, category')
            .in('dream_id', dreamIds);

          if (symbolsData) {
            const symbolCounts = symbolsData.reduce((acc, symbol) => {
              const key = symbol.symbol;
              if (!acc[key]) {
                acc[key] = { symbol: symbol.symbol, count: 0, category: symbol.category };
              }
              acc[key].count++;
              return acc;
            }, {} as Record<string, Pattern>);

            const sortedPatterns = Object.values(symbolCounts)
              .sort((a, b) => b.count - a.count)
              .slice(0, 10);

            setPatterns(sortedPatterns);
          }
        }
      }
    } catch (error) {
      console.error('Error loading patterns:', error);
    } finally {
      setLoading(false);
    }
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

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      nature: 'from-green-400 to-emerald-500',
      animal: 'from-orange-400 to-red-500',
      person: 'from-blue-400 to-indigo-500',
      object: 'from-purple-400 to-pink-500',
      action: 'from-yellow-400 to-orange-500',
      transformation: 'from-pink-400 to-rose-500',
    };
    return colors[category] || 'from-gray-400 to-gray-500';
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20 animate-slide-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl">
          <Brain className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Pattern Analysis</h2>
          <p className="text-purple-200 text-sm">Insights from your dreams</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-xl p-4 border border-purple-300/30">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-5 h-5 text-purple-300" />
            <span className="text-purple-200 text-sm font-semibold">Total Dreams</span>
          </div>
          <p className="text-3xl font-bold text-white">{totalDreams}</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500/30 to-cyan-500/30 rounded-xl p-4 border border-blue-300/30">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-blue-300" />
            <span className="text-blue-200 text-sm font-semibold">Avg Mood</span>
          </div>
          <p className="text-3xl font-bold text-white">{avgMood}/10</p>
        </div>

        <div className="bg-gradient-to-br from-green-500/30 to-emerald-500/30 rounded-xl p-4 border border-green-300/30">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-green-300" />
            <span className="text-green-200 text-sm font-semibold">Unique Symbols</span>
          </div>
          <p className="text-3xl font-bold text-white">{patterns.length}</p>
        </div>
      </div>

      {patterns.length > 0 ? (
        <div className="space-y-3">
          <h3 className="text-white font-semibold mb-3">Recurring Symbols</h3>
          {patterns.map((pattern, idx) => (
            <div
              key={idx}
              className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 bg-gradient-to-r ${getCategoryColor(pattern.category)} rounded-lg text-white text-sm font-semibold`}>
                    {pattern.category}
                  </span>
                  <span className="text-white font-semibold capitalize">{pattern.symbol}</span>
                </div>
                <span className="text-purple-200 font-bold">{pattern.count}×</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${getCategoryColor(pattern.category)} transition-all duration-500`}
                  style={{ width: `${(pattern.count / totalDreams) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-purple-200">
            Record more dreams to discover recurring patterns and symbols.
          </p>
        </div>
      )}
    </div>
  );
}
