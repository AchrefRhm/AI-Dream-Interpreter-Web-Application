export interface Database {
  public: {
    Tables: {
      dreams: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          description: string;
          dream_date: string;
          mood_score: number;
          intensity: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title?: string;
          description: string;
          dream_date?: string;
          mood_score?: number;
          intensity?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          description?: string;
          dream_date?: string;
          mood_score?: number;
          intensity?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      dream_symbols: {
        Row: {
          id: string;
          dream_id: string;
          symbol: string;
          category: string;
          significance: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          dream_id: string;
          symbol: string;
          category?: string;
          significance?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          dream_id?: string;
          symbol?: string;
          category?: string;
          significance?: number;
          created_at?: string;
        };
      };
      dream_interpretations: {
        Row: {
          id: string;
          dream_id: string;
          interpretation: string;
          psychological_themes: string[];
          emotions_detected: string[];
          suggestions: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          dream_id: string;
          interpretation: string;
          psychological_themes?: string[];
          emotions_detected?: string[];
          suggestions?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          dream_id?: string;
          interpretation?: string;
          psychological_themes?: string[];
          emotions_detected?: string[];
          suggestions?: string;
          created_at?: string;
        };
      };
      dream_patterns: {
        Row: {
          id: string;
          user_id: string;
          pattern_type: string;
          frequency: number;
          related_symbols: string[];
          first_detected: string;
          last_detected: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          pattern_type: string;
          frequency?: number;
          related_symbols?: string[];
          first_detected?: string;
          last_detected?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          pattern_type?: string;
          frequency?: number;
          related_symbols?: string[];
          first_detected?: string;
          last_detected?: string;
          created_at?: string;
        };
      };
    };
  };
}

export type Dream = Database['public']['Tables']['dreams']['Row'];
export type DreamInsert = Database['public']['Tables']['dreams']['Insert'];
export type DreamSymbol = Database['public']['Tables']['dream_symbols']['Row'];
export type DreamInterpretation = Database['public']['Tables']['dream_interpretations']['Row'];
export type DreamPattern = Database['public']['Tables']['dream_patterns']['Row'];
