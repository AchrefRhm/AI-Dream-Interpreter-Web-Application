/*
  # Dream Interpreter Database Schema

  ## Overview
  This migration creates the complete database schema for the AI Dream Interpreter application.
  It includes tables for storing dreams, extracted symbols, interpretations, and user analytics.

  ## New Tables

  ### 1. `dreams`
  Stores user dream entries with their descriptions and metadata.
  - `id` (uuid, primary key) - Unique identifier for each dream
  - `user_id` (uuid, foreign key) - References auth.users
  - `title` (text) - Optional dream title
  - `description` (text) - Full dream description
  - `dream_date` (date) - When the dream occurred
  - `mood_score` (integer) - Overall mood rating (1-10)
  - `intensity` (integer) - Dream intensity level (1-10)
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 2. `dream_symbols`
  Stores extracted symbols from dreams with their meanings.
  - `id` (uuid, primary key) - Unique identifier
  - `dream_id` (uuid, foreign key) - References dreams table
  - `symbol` (text) - The extracted symbol name
  - `category` (text) - Symbol category (e.g., 'nature', 'person', 'object')
  - `significance` (integer) - Importance level (1-10)
  - `created_at` (timestamptz) - Record creation timestamp

  ### 3. `dream_interpretations`
  Stores AI-generated interpretations for each dream.
  - `id` (uuid, primary key) - Unique identifier
  - `dream_id` (uuid, foreign key) - References dreams table
  - `interpretation` (text) - Full interpretation text
  - `psychological_themes` (text[]) - Array of identified themes
  - `emotions_detected` (text[]) - Array of detected emotions
  - `suggestions` (text) - Recommendations for the dreamer
  - `created_at` (timestamptz) - Record creation timestamp

  ### 4. `dream_patterns`
  Tracks recurring patterns across multiple dreams for each user.
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid, foreign key) - References auth.users
  - `pattern_type` (text) - Type of pattern detected
  - `frequency` (integer) - How often it occurs
  - `related_symbols` (text[]) - Associated symbols
  - `first_detected` (timestamptz) - When pattern was first identified
  - `last_detected` (timestamptz) - Most recent occurrence
  - `created_at` (timestamptz) - Record creation timestamp

  ## Security
  - All tables have Row Level Security (RLS) enabled
  - Users can only access their own dreams, symbols, interpretations, and patterns
  - Separate policies for SELECT, INSERT, UPDATE, and DELETE operations
  - All policies restrict access to authenticated users only

  ## Indexes
  - Indexes on foreign keys for optimal query performance
  - Indexes on user_id columns for fast user-specific queries
  - Index on dream_date for timeline queries
*/

-- Create dreams table
CREATE TABLE IF NOT EXISTS dreams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text DEFAULT '',
  description text NOT NULL,
  dream_date date DEFAULT CURRENT_DATE,
  mood_score integer DEFAULT 5 CHECK (mood_score >= 1 AND mood_score <= 10),
  intensity integer DEFAULT 5 CHECK (intensity >= 1 AND intensity <= 10),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create dream_symbols table
CREATE TABLE IF NOT EXISTS dream_symbols (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  dream_id uuid NOT NULL REFERENCES dreams(id) ON DELETE CASCADE,
  symbol text NOT NULL,
  category text DEFAULT 'general',
  significance integer DEFAULT 5 CHECK (significance >= 1 AND significance <= 10),
  created_at timestamptz DEFAULT now()
);

-- Create dream_interpretations table
CREATE TABLE IF NOT EXISTS dream_interpretations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  dream_id uuid NOT NULL REFERENCES dreams(id) ON DELETE CASCADE,
  interpretation text NOT NULL,
  psychological_themes text[] DEFAULT '{}',
  emotions_detected text[] DEFAULT '{}',
  suggestions text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create dream_patterns table
CREATE TABLE IF NOT EXISTS dream_patterns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  pattern_type text NOT NULL,
  frequency integer DEFAULT 1,
  related_symbols text[] DEFAULT '{}',
  first_detected timestamptz DEFAULT now(),
  last_detected timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_dreams_user_id ON dreams(user_id);
CREATE INDEX IF NOT EXISTS idx_dreams_dream_date ON dreams(dream_date DESC);
CREATE INDEX IF NOT EXISTS idx_dream_symbols_dream_id ON dream_symbols(dream_id);
CREATE INDEX IF NOT EXISTS idx_dream_interpretations_dream_id ON dream_interpretations(dream_id);
CREATE INDEX IF NOT EXISTS idx_dream_patterns_user_id ON dream_patterns(user_id);

-- Enable Row Level Security
ALTER TABLE dreams ENABLE ROW LEVEL SECURITY;
ALTER TABLE dream_symbols ENABLE ROW LEVEL SECURITY;
ALTER TABLE dream_interpretations ENABLE ROW LEVEL SECURITY;
ALTER TABLE dream_patterns ENABLE ROW LEVEL SECURITY;

-- RLS Policies for dreams table
CREATE POLICY "Users can view own dreams"
  ON dreams FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own dreams"
  ON dreams FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own dreams"
  ON dreams FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own dreams"
  ON dreams FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for dream_symbols table
CREATE POLICY "Users can view symbols from own dreams"
  ON dream_symbols FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM dreams
      WHERE dreams.id = dream_symbols.dream_id
      AND dreams.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert symbols for own dreams"
  ON dream_symbols FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM dreams
      WHERE dreams.id = dream_symbols.dream_id
      AND dreams.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete symbols from own dreams"
  ON dream_symbols FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM dreams
      WHERE dreams.id = dream_symbols.dream_id
      AND dreams.user_id = auth.uid()
    )
  );

-- RLS Policies for dream_interpretations table
CREATE POLICY "Users can view interpretations of own dreams"
  ON dream_interpretations FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM dreams
      WHERE dreams.id = dream_interpretations.dream_id
      AND dreams.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert interpretations for own dreams"
  ON dream_interpretations FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM dreams
      WHERE dreams.id = dream_interpretations.dream_id
      AND dreams.user_id = auth.uid()
    )
  );

-- RLS Policies for dream_patterns table
CREATE POLICY "Users can view own patterns"
  ON dream_patterns FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own patterns"
  ON dream_patterns FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own patterns"
  ON dream_patterns FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own patterns"
  ON dream_patterns FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
