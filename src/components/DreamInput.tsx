import { useState } from 'react';
import { Moon, Sparkles, Calendar, Sliders } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { analyzeDream } from '../services/dreamInterpreter';

interface DreamInputProps {
  onDreamAdded: () => void;
}

export default function DreamInput({ onDreamAdded }: DreamInputProps) {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dreamDate, setDreamDate] = useState(new Date().toISOString().split('T')[0]);
  const [intensity, setIntensity] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const analysis = analyzeDream(description);

      const { data: dreamData, error: dreamError } = await supabase
        .from('dreams')
        .insert({
          user_id: user.id,
          title,
          description,
          dream_date: dreamDate,
          mood_score: analysis.moodScore,
          intensity,
        })
        .select()
        .maybeSingle();

      if (dreamError) throw dreamError;
      if (!dreamData) throw new Error('Failed to create dream');

      const symbolInserts = analysis.symbols.map(symbol => ({
        dream_id: dreamData.id,
        symbol: symbol.symbol,
        category: symbol.category,
        significance: symbol.significance,
      }));

      if (symbolInserts.length > 0) {
        const { error: symbolsError } = await supabase
          .from('dream_symbols')
          .insert(symbolInserts);

        if (symbolsError) throw symbolsError;
      }

      const { error: interpretationError } = await supabase
        .from('dream_interpretations')
        .insert({
          dream_id: dreamData.id,
          interpretation: analysis.interpretation,
          psychological_themes: analysis.psychologicalThemes,
          emotions_detected: analysis.emotionsDetected,
          suggestions: analysis.suggestions,
        });

      if (interpretationError) throw interpretationError;

      setSuccess(true);
      setTitle('');
      setDescription('');
      setIntensity(5);

      setTimeout(() => {
        setSuccess(false);
        onDreamAdded();
      }, 2000);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save dream');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20 animate-slide-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl">
          <Moon className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Record Your Dream</h2>
          <p className="text-purple-200 text-sm">Capture the details while they're fresh</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-white font-semibold mb-2">Dream Title (Optional)</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Flying Over Mountains"
            className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
          />
        </div>

        <div>
          <label className="block text-white font-semibold mb-2 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Dream Date
          </label>
          <input
            type="date"
            value={dreamDate}
            onChange={(e) => setDreamDate(e.target.value)}
            className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
          />
        </div>

        <div>
          <label className="block text-white font-semibold mb-2">
            Dream Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={8}
            placeholder="Describe your dream in as much detail as possible. Include people, places, emotions, colors, and any significant events..."
            className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all resize-none"
          />
        </div>

        <div>
          <label className="block text-white font-semibold mb-3 flex items-center gap-2">
            <Sliders className="w-4 h-4" />
            Dream Intensity: {intensity}/10
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={intensity}
            onChange={(e) => setIntensity(Number(e.target.value))}
            className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer range-slider"
          />
          <div className="flex justify-between text-xs text-purple-200 mt-1">
            <span>Subtle</span>
            <span>Vivid</span>
            <span>Intense</span>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-400/50 text-red-100 px-4 py-3 rounded-xl text-sm animate-shake">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-500/20 border border-green-400/50 text-green-100 px-4 py-3 rounded-xl text-sm animate-fade-in">
            Dream recorded and analyzed successfully!
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !description.trim()}
          className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Analyzing Dream...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Interpret Dream
            </>
          )}
        </button>
      </form>
    </div>
  );
}
