import { useState } from 'react';
import { Calendar, Moon, TrendingUp, Eye, EyeOff, Sparkles } from 'lucide-react';
import type { Dream } from '../types/database';

interface DreamCardProps {
  dream: Dream;
  interpretation?: {
    interpretation: string;
    psychological_themes: string[];
    emotions_detected: string[];
    suggestions: string;
  };
  symbols?: Array<{ symbol: string; category: string; significance: number }>;
}

export default function DreamCard({ dream, interpretation, symbols }: DreamCardProps) {
  const [expanded, setExpanded] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getMoodColor = (score: number) => {
    if (score >= 8) return 'from-green-400 to-emerald-500';
    if (score >= 6) return 'from-blue-400 to-cyan-500';
    if (score >= 4) return 'from-yellow-400 to-orange-500';
    return 'from-red-400 to-pink-500';
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 overflow-hidden hover:shadow-2xl transition-all duration-300 animate-fade-in">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-2">
              {dream.title || 'Untitled Dream'}
            </h3>
            <div className="flex items-center gap-4 text-purple-200 text-sm">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {formatDate(dream.dream_date)}
              </span>
              <span className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                Intensity: {dream.intensity}/10
              </span>
            </div>
          </div>
          <div className={`px-4 py-2 rounded-xl bg-gradient-to-r ${getMoodColor(dream.mood_score)} text-white font-semibold text-sm shadow-lg`}>
            Mood: {dream.mood_score}/10
          </div>
        </div>

        <p className="text-purple-100 leading-relaxed mb-4 line-clamp-3">
          {dream.description}
        </p>

        {symbols && symbols.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {symbols.slice(0, 5).map((symbol, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-purple-500/30 backdrop-blur-sm rounded-full text-white text-sm border border-purple-300/30"
              >
                {symbol.symbol}
              </span>
            ))}
            {symbols.length > 5 && (
              <span className="px-3 py-1 bg-purple-500/30 backdrop-blur-sm rounded-full text-white text-sm border border-purple-300/30">
                +{symbols.length - 5} more
              </span>
            )}
          </div>
        )}

        {interpretation && (
          <>
            <button
              onClick={() => setExpanded(!expanded)}
              className="w-full flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-semibold transition-all duration-300"
            >
              {expanded ? (
                <>
                  <EyeOff className="w-4 h-4" />
                  Hide Interpretation
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4" />
                  View Interpretation
                </>
              )}
            </button>

            {expanded && (
              <div className="mt-4 space-y-4 animate-slide-up">
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-5 h-5 text-yellow-300" />
                    <h4 className="text-white font-semibold">Interpretation</h4>
                  </div>
                  <p className="text-purple-100 leading-relaxed whitespace-pre-line">
                    {interpretation.interpretation}
                  </p>
                </div>

                {interpretation.psychological_themes.length > 0 && (
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <h4 className="text-white font-semibold mb-2">Psychological Themes</h4>
                    <div className="flex flex-wrap gap-2">
                      {interpretation.psychological_themes.map((theme, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white text-sm"
                        >
                          {theme}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {interpretation.emotions_detected.length > 0 && (
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <h4 className="text-white font-semibold mb-2">Emotions Detected</h4>
                    <div className="flex flex-wrap gap-2">
                      {interpretation.emotions_detected.map((emotion, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-blue-500/30 backdrop-blur-sm rounded-full text-white text-sm capitalize border border-blue-300/30"
                        >
                          {emotion}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {interpretation.suggestions && (
                  <div className="p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl border border-purple-300/30">
                    <h4 className="text-white font-semibold mb-2">Suggestions</h4>
                    <p className="text-purple-100 leading-relaxed">
                      {interpretation.suggestions}
                    </p>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      <div className="h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 opacity-50"></div>
    </div>
  );
}
