import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Heart, TrendingUp, Calendar } from 'lucide-react';

interface MoodData {
  date: string;
  mood: number;
  intensity: number;
}

interface MoodVisualizationProps {
  refresh: number;
}

export default function MoodVisualization({ refresh }: MoodVisualizationProps) {
  const { user } = useAuth();
  const [moodData, setMoodData] = useState<MoodData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMoodData();
  }, [user, refresh]);

  const loadMoodData = async () => {
    if (!user) return;

    setLoading(true);

    try {
      const { data } = await supabase
        .from('dreams')
        .select('dream_date, mood_score, intensity')
        .eq('user_id', user.id)
        .order('dream_date', { ascending: true })
        .limit(30);

      if (data) {
        const moodData = data.map(d => ({
          date: d.dream_date,
          mood: d.mood_score,
          intensity: d.intensity,
        }));
        setMoodData(moodData);
      }
    } catch (error) {
      console.error('Error loading mood data:', error);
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

  if (moodData.length === 0) {
    return (
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Mood Visualization</h2>
            <p className="text-purple-200 text-sm">Track your emotional journey</p>
          </div>
        </div>
        <div className="text-center py-8">
          <p className="text-purple-200">
            Record dreams to see your mood patterns over time.
          </p>
        </div>
      </div>
    );
  }

  const maxMood = 10;
  const avgMood = moodData.reduce((sum, d) => sum + d.mood, 0) / moodData.length;
  const trend = moodData.length > 1
    ? moodData[moodData.length - 1].mood - moodData[0].mood
    : 0;

  const getMoodColor = (mood: number) => {
    if (mood >= 8) return 'bg-green-400';
    if (mood >= 6) return 'bg-blue-400';
    if (mood >= 4) return 'bg-yellow-400';
    return 'bg-red-400';
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20 animate-slide-up">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl">
          <Heart className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Mood Visualization</h2>
          <p className="text-purple-200 text-sm">Track your emotional journey</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500/30 to-cyan-500/30 rounded-xl p-4 border border-blue-300/30">
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-5 h-5 text-blue-300" />
            <span className="text-blue-200 text-sm font-semibold">Average Mood</span>
          </div>
          <p className="text-3xl font-bold text-white">{avgMood.toFixed(1)}/10</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-xl p-4 border border-purple-300/30">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-purple-300" />
            <span className="text-purple-200 text-sm font-semibold">Mood Trend</span>
          </div>
          <p className="text-3xl font-bold text-white">
            {trend > 0 ? '+' : ''}{trend.toFixed(1)}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          Recent Mood History
        </h3>

        <div className="space-y-3">
          {moodData.slice(-10).reverse().map((data, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-purple-200">
                  {new Date(data.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
                <span className="text-white font-semibold">{data.mood}/10</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full ${getMoodColor(data.mood)} transition-all duration-500 rounded-full shadow-lg`}
                  style={{
                    width: `${(data.mood / maxMood) * 100}%`,
                    boxShadow: '0 0 10px rgba(255, 255, 255, 0.5)',
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
