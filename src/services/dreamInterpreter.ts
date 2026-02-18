export interface DreamAnalysis {
  symbols: Array<{
    symbol: string;
    category: string;
    significance: number;
    meaning: string;
  }>;
  interpretation: string;
  psychologicalThemes: string[];
  emotionsDetected: string[];
  suggestions: string;
  moodScore: number;
}

const symbolDatabase: Record<string, { category: string; meaning: string; significance: number }> = {
  water: { category: 'nature', meaning: 'Emotions, subconscious, purification', significance: 8 },
  fire: { category: 'nature', meaning: 'Passion, transformation, destruction', significance: 9 },
  flying: { category: 'action', meaning: 'Freedom, ambition, escape from limitations', significance: 8 },
  falling: { category: 'action', meaning: 'Loss of control, anxiety, insecurity', significance: 7 },
  death: { category: 'transformation', meaning: 'Endings, transitions, transformation', significance: 9 },
  birth: { category: 'transformation', meaning: 'New beginnings, creativity, potential', significance: 9 },
  snake: { category: 'animal', meaning: 'Wisdom, danger, transformation, healing', significance: 8 },
  cat: { category: 'animal', meaning: 'Independence, mystery, femininity', significance: 6 },
  dog: { category: 'animal', meaning: 'Loyalty, protection, friendship', significance: 7 },
  house: { category: 'place', meaning: 'Self, mind, security, family', significance: 7 },
  car: { category: 'object', meaning: 'Direction, control, journey through life', significance: 6 },
  mirror: { category: 'object', meaning: 'Self-reflection, truth, identity', significance: 7 },
  door: { category: 'object', meaning: 'Opportunities, transitions, choices', significance: 7 },
  stairs: { category: 'object', meaning: 'Progress, spiritual journey, elevation', significance: 6 },
  teeth: { category: 'body', meaning: 'Anxiety, power, communication concerns', significance: 7 },
  baby: { category: 'person', meaning: 'Vulnerability, new projects, innocence', significance: 7 },
  mother: { category: 'person', meaning: 'Nurturing, comfort, origins', significance: 8 },
  father: { category: 'person', meaning: 'Authority, guidance, protection', significance: 8 },
  stranger: { category: 'person', meaning: 'Unknown aspects of self, new experiences', significance: 6 },
  ocean: { category: 'nature', meaning: 'Deep emotions, vast unconscious', significance: 8 },
  forest: { category: 'nature', meaning: 'Unknown, exploration, natural self', significance: 7 },
  mountain: { category: 'nature', meaning: 'Obstacles, achievements, spiritual goals', significance: 7 },
  sun: { category: 'nature', meaning: 'Consciousness, vitality, masculine energy', significance: 8 },
  moon: { category: 'nature', meaning: 'Intuition, cycles, feminine energy', significance: 8 },
  darkness: { category: 'concept', meaning: 'Unknown, fear, unconscious', significance: 7 },
  light: { category: 'concept', meaning: 'Clarity, understanding, enlightenment', significance: 8 },
  lost: { category: 'state', meaning: 'Confusion, lack of direction, transition', significance: 6 },
  naked: { category: 'state', meaning: 'Vulnerability, authenticity, exposure', significance: 7 },
  chase: { category: 'action', meaning: 'Avoidance, fear, running from issues', significance: 7 },
  exam: { category: 'situation', meaning: 'Testing, judgment, self-evaluation', significance: 6 },
  wedding: { category: 'situation', meaning: 'Union, commitment, major life change', significance: 7 },
  funeral: { category: 'situation', meaning: 'Endings, grief, letting go', significance: 8 },
};

const emotionKeywords: Record<string, string[]> = {
  fear: ['scared', 'afraid', 'terrified', 'frightened', 'anxious', 'worried', 'panic', 'nervous'],
  joy: ['happy', 'excited', 'joyful', 'delighted', 'pleased', 'cheerful', 'content'],
  sadness: ['sad', 'depressed', 'unhappy', 'miserable', 'sorrowful', 'melancholy', 'grief'],
  anger: ['angry', 'furious', 'mad', 'irritated', 'annoyed', 'frustrated', 'rage'],
  surprise: ['surprised', 'shocked', 'astonished', 'amazed', 'startled', 'stunned'],
  confusion: ['confused', 'lost', 'puzzled', 'bewildered', 'disoriented', 'uncertain'],
  peace: ['calm', 'peaceful', 'serene', 'tranquil', 'relaxed', 'content'],
  love: ['love', 'affection', 'caring', 'tender', 'warm', 'intimate'],
};

const psychologicalThemeKeywords: Record<string, string[]> = {
  'Identity & Self': ['mirror', 'naked', 'stranger', 'transformation', 'mask', 'reflection'],
  'Relationships': ['mother', 'father', 'friend', 'partner', 'family', 'stranger', 'love'],
  'Control & Power': ['car', 'driving', 'falling', 'flying', 'control', 'lead', 'command'],
  'Fear & Anxiety': ['chase', 'falling', 'darkness', 'monster', 'death', 'lost', 'trapped'],
  'Growth & Change': ['birth', 'door', 'journey', 'stairs', 'transformation', 'butterfly'],
  'Spirituality': ['light', 'heaven', 'angel', 'meditation', 'temple', 'prayer'],
  'Career & Achievement': ['exam', 'work', 'success', 'failure', 'competition', 'mountain'],
  'Health & Body': ['teeth', 'blood', 'pain', 'healing', 'illness', 'energy'],
};

function extractSymbols(description: string): Array<{ symbol: string; category: string; significance: number; meaning: string }> {
  const lowerDesc = description.toLowerCase();
  const foundSymbols: Array<{ symbol: string; category: string; significance: number; meaning: string }> = [];

  for (const [symbol, data] of Object.entries(symbolDatabase)) {
    if (lowerDesc.includes(symbol)) {
      foundSymbols.push({
        symbol,
        category: data.category,
        significance: data.significance,
        meaning: data.meaning,
      });
    }
  }

  foundSymbols.sort((a, b) => b.significance - a.significance);
  return foundSymbols.slice(0, 10);
}

function detectEmotions(description: string): string[] {
  const lowerDesc = description.toLowerCase();
  const detectedEmotions: string[] = [];

  for (const [emotion, keywords] of Object.entries(emotionKeywords)) {
    if (keywords.some(keyword => lowerDesc.includes(keyword))) {
      detectedEmotions.push(emotion);
    }
  }

  return detectedEmotions;
}

function identifyThemes(description: string, symbols: string[]): string[] {
  const lowerDesc = description.toLowerCase();
  const allContent = lowerDesc + ' ' + symbols.join(' ');
  const identifiedThemes: string[] = [];

  for (const [theme, keywords] of Object.entries(psychologicalThemeKeywords)) {
    if (keywords.some(keyword => allContent.includes(keyword))) {
      identifiedThemes.push(theme);
    }
  }

  return identifiedThemes.slice(0, 4);
}

function calculateMoodScore(emotions: string[], symbols: Array<{ significance: number }>): number {
  const positiveEmotions = ['joy', 'peace', 'love', 'surprise'];
  const negativeEmotions = ['fear', 'sadness', 'anger'];

  let score = 5;

  emotions.forEach(emotion => {
    if (positiveEmotions.includes(emotion)) score += 1;
    if (negativeEmotions.includes(emotion)) score -= 1;
  });

  return Math.max(1, Math.min(10, score));
}

function generateInterpretation(
  symbols: Array<{ symbol: string; meaning: string; significance: number }>,
  emotions: string[],
  themes: string[]
): string {
  let interpretation = '';

  if (symbols.length > 0) {
    interpretation += `Your dream reveals several significant symbols. `;
    const topSymbols = symbols.slice(0, 3);
    topSymbols.forEach((sym, idx) => {
      if (idx === 0) {
        interpretation += `Most prominently, ${sym.symbol} appears, representing ${sym.meaning}. `;
      } else {
        interpretation += `The presence of ${sym.symbol} suggests ${sym.meaning}. `;
      }
    });
  }

  if (emotions.length > 0) {
    interpretation += `\n\nEmotionally, this dream reflects feelings of ${emotions.join(', ')}. `;
    interpretation += `These emotions often indicate your current psychological state and how you're processing recent experiences. `;
  }

  if (themes.length > 0) {
    interpretation += `\n\nThe underlying themes of ${themes.join(' and ')} suggest that `;
    if (themes.includes('Fear & Anxiety')) {
      interpretation += `you may be confronting unresolved anxieties or concerns in your waking life. `;
    }
    if (themes.includes('Growth & Change')) {
      interpretation += `you are experiencing or anticipating significant personal transformation. `;
    }
    if (themes.includes('Relationships')) {
      interpretation += `your connections with others are playing a significant role in your subconscious mind. `;
    }
  }

  interpretation += `\n\nDreams serve as a bridge between your conscious and unconscious mind, offering insights into your deepest thoughts, fears, and desires.`;

  return interpretation;
}

function generateSuggestions(themes: string[], emotions: string[]): string {
  const suggestions: string[] = [];

  if (emotions.includes('fear') || emotions.includes('anxiety')) {
    suggestions.push('Consider practicing relaxation techniques or meditation to address underlying anxieties.');
  }

  if (themes.includes('Relationships')) {
    suggestions.push('Reflect on your current relationships and consider if there are unresolved issues that need attention.');
  }

  if (themes.includes('Growth & Change')) {
    suggestions.push('Embrace the changes occurring in your life. This dream suggests you are ready for transformation.');
  }

  if (themes.includes('Identity & Self')) {
    suggestions.push('Take time for self-reflection and explore different aspects of your personality.');
  }

  if (suggestions.length === 0) {
    suggestions.push('Keep a dream journal to track patterns and gain deeper insights into your subconscious mind.');
  }

  return suggestions.join(' ');
}

export function analyzeDream(description: string): DreamAnalysis {
  const symbols = extractSymbols(description);
  const emotions = detectEmotions(description);
  const themes = identifyThemes(description, symbols.map(s => s.symbol));
  const interpretation = generateInterpretation(symbols, emotions, themes);
  const suggestions = generateSuggestions(themes, emotions);
  const moodScore = calculateMoodScore(emotions, symbols);

  return {
    symbols,
    interpretation,
    psychologicalThemes: themes,
    emotionsDetected: emotions,
    suggestions,
    moodScore,
  };
}
