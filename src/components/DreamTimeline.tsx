import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import DreamCard from './DreamCard';
import { Moon, Sparkles } from 'lucide-react';

interface DreamWithDetails {
  dream: any;
  interpretation?: any;
  symbols?: any[];
}

interface DreamTimelineProps {
  refresh: number;
}

export default function DreamTimeline({ refresh }: DreamTimelineProps) {
  const { user } = useAuth();
  const [dreams, setDreams] = useState<DreamWithDetails[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDreams();
  }, [user, refresh]);

  const loadDreams = async () => {
    if (!user) return;

    setLoading(true);

    try {
      const { data: dreamsData, error: dreamsError } = await supabase
        .from('dreams')
        .select('*')
        .eq('user_id', user.id)
        .order('dream_date', { ascending: false });

      if (dreamsError) throw dreamsError;

      const dreamsWithDetails = await Promise.all(
        (dreamsData || []).map(async (dream) => {
          const { data: interpretation } = await supabase
            .from('dream_interpretations')
            .select('*')
            .eq('dream_id', dream.id)
            .maybeSingle();

          const { data: symbols } = await supabase
            .from('dream_symbols')
            .select('*')
            .eq('dream_id', dream.id)
            .order('significance', { ascending: false });

          return {
            dream,
            interpretation: interpretation || undefined,
            symbols: symbols || [],
          };
        })
      );

      setDreams(dreamsWithDetails);
    } catch (error) {
      console.error('Error loading dreams:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-400/30 border-t-purple-400 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-purple-200">Loading your dreams...</p>
        </div>
      </div>
    );
  }

  if (dreams.length === 0) {
    return (
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-12 border border-white/20 text-center">
        <Moon className="w-16 h-16 text-purple-300 mx-auto mb-4 animate-float" />
        <h3 className="text-2xl font-bold text-white mb-2">No Dreams Yet</h3>
        <p className="text-purple-200">
          Start recording your dreams to unlock insights into your subconscious mind.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Dream Timeline</h2>
          <p className="text-purple-200 text-sm">{dreams.length} dreams recorded</p>
        </div>
      </div>

      <div className="space-y-6">
        {dreams.map((dreamData) => (
          <DreamCard
            key={dreamData.dream.id}
            dream={dreamData.dream}
            interpretation={dreamData.interpretation}
            symbols={dreamData.symbols}
          />
        ))}
      </div>
    </div>
  );
}
